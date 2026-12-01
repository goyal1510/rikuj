#!/usr/bin/env python3
"""Dependency-free local documentation checks; no network or database access."""
from pathlib import Path
from collections import Counter
from urllib.parse import unquote, urlsplit
import argparse
import hashlib
import json
import os
import re
import sys
import unicodedata

ROOT = Path(__file__).resolve().parents[2]
LINK = re.compile(r'\]\(([^\s)]+)(?:\s+"[^"]*")?\)')
HEADING = re.compile(r'^#{1,6} (.+)$', re.M)
EXPLICIT = re.compile(r'<a\s+(?:id|name)=["\']([^"\']+)["\'][^>]*>')
FIELD = re.compile(r'^\| `([a-z][a-z0-9_]*)` \|', re.M)
COMMON = ['id', 'created_at', 'created_by', 'updated_at', 'updated_by', 'public_id']


def slug(text):
    text = re.sub(r'<[^>]+>', '', text).lower().strip()
    return ''.join(c for c in text if c in '-_ ' or unicodedata.category(c)[0] in 'LN').replace(' ', '-')


def markdown_paths(root):
    """Inspect authored docs, pruning installed dependencies and build outputs."""
    excluded = {'.git', 'node_modules', '.next', '.turbo', 'dist', 'coverage', 'playwright-report', 'test-results'}
    result = []
    for directory, dirs, files in os.walk(root):
        dirs[:] = [name for name in dirs if name not in excluded]
        result.extend(Path(directory) / name for name in files if name.endswith('.md'))
    return sorted(result)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source-root', type=Path, help='Optional original input root; verify transfer input hashes read-only')
    args = parser.parse_args()
    errors = []
    paths = markdown_paths(ROOT)
    texts = {p: p.read_text() for p in paths}
    anchors = {}
    for path, text in texts.items():
        counts = Counter()
        ids = set(EXPLICIT.findall(text))
        explicit_counts = Counter(EXPLICIT.findall(text))
        for value, n in explicit_counts.items():
            if n > 1:
                errors.append(f'{path.relative_to(ROOT)}: repeated explicit anchor {value}')
        for heading in HEADING.findall(text):
            value = slug(heading)
            n = counts[value]
            counts[value] += 1
            ids.add(value + ('-' + str(n) if n else ''))
        anchors[path] = ids
        if re.search(r'\bgosujago\b|\borbit\b', text, re.I):
            errors.append(f'{path.relative_to(ROOT)}: retired project label')
    checked_links = 0
    for path, text in texts.items():
        for match in LINK.finditer(text):
            url = match.group(1)
            parsed = urlsplit(url)
            if parsed.scheme or parsed.netloc:
                continue
            checked_links += 1
            target = (path.parent / unquote(parsed.path)).resolve() if parsed.path else path
            if not target.is_relative_to(ROOT):
                errors.append(f'{path.relative_to(ROOT)}: link outside repository: {url}')
            elif not target.exists():
                errors.append(f'{path.relative_to(ROOT)}: missing target: {url}')
            elif parsed.fragment and target in anchors and unquote(parsed.fragment) not in anchors[target]:
                errors.append(f'{path.relative_to(ROOT)}: missing anchor: {url}')

    manifest = json.loads((ROOT / 'docs/research/transfer-manifest.json').read_text())
    source_files = manifest['source_files']
    source_names = {item['path'] for item in source_files}
    destination_names = {item['destination'] for item in manifest['sections']}
    for item in manifest['sections']:
        if item['source_path'] not in source_names or not (ROOT / item['destination']).is_file():
            errors.append(f'Unresolved transfer section: {item["source_path"]}: {item["source_section"]}')
    if args.source_root:
        for item in source_files:
            original = args.source_root / item['path']
            if not original.is_file() or hashlib.sha256(original.read_bytes()).hexdigest() != item['sha256']:
                errors.append(f'Original input changed since transfer: {item["path"]}')

    clinical_dir = ROOT / 'docs/domains/clinical-care/dictionary'
    clinical = []
    for path in clinical_dir.glob('*.md'):
        text = path.read_text()
        matches = list(re.finditer(r'^#### `([a-z][a-z0-9_]*)`\s*$', text, re.M))
        for i, match in enumerate(matches):
            body = text[match.end():matches[i + 1].start() if i + 1 < len(matches) else len(text)]
            clinical.append((match.group(1), body))
    foundation = []
    for name in ['docs/domains/organisation/dictionary.md', 'docs/domains/patient-access/contact-and-identifier-dictionary.md', 'docs/platform/access/dictionary.md']:
        text = (ROOT / name).read_text()
        matches = list(re.finditer(r'^#### `([a-z][a-z0-9_]*)` foundation definition\s*$', text, re.M))
        for i, match in enumerate(matches):
            body = text[match.end():matches[i + 1].start() if i + 1 < len(matches) else len(text)]
            foundation.append((match.group(1), body))
    for label, records, expected_records, expected_fields in [('clinical', clinical, 68, 437), ('foundation', foundation, 54, 417)]:
        if len(records) != expected_records:
            errors.append(f'{label}: expected {expected_records} definitions, found {len(records)}')
        count = 0
        for name, body in records:
            fields = FIELD.findall(body)
            count += len(fields)
            if len(fields) != len(set(fields)):
                errors.append(f'{label}/{name}: duplicate record-specific field name')
            if not re.search(r'\*\*Inherits:\*\* Common\b', body):
                errors.append(f'{label}/{name}: Common inheritance missing')
            if set(COMMON) & set(fields):
                errors.append(f'{label}/{name}: inherited common fields repeated locally')
        if count != expected_fields:
            errors.append(f'{label}: expected {expected_fields} record-specific fields, found {count}')
    names = [name for name, _ in clinical + foundation]
    if len(names) != len(set(names)):
        errors.append('Duplicate logical definition across clinical/foundation dictionaries')
    common = FIELD.findall((ROOT / 'docs/platform/data/common-columns.md').read_text())
    if common != COMMON:
        errors.append(f'Common-column contract drift: {common}')

    result = {
        'markdown_files': len(paths), 'local_links_checked': checked_links,
        'transferred_source_documents': len(source_files),
        'source_sections': len(manifest['sections']), 'imported_destination_documents': len(destination_names),
        'clinical_definitions': len(clinical), 'clinical_specific_fields': sum(len(FIELD.findall(body)) for _, body in clinical),
        'foundation_definitions': len(foundation), 'foundation_specific_fields': sum(len(FIELD.findall(body)) for _, body in foundation),
        'common_columns': common,
        'original_input_hashes_checked': len(source_files) if args.source_root else 0,
        'errors': errors,
        'limits': 'No external URL checks, clinical/source semantic certification, Mermaid rendering, dependency/build tests, SQL or runtime authorisation verification.'
    }
    print(json.dumps(result, indent=2, ensure_ascii=False))
    return 1 if errors else 0


if __name__ == '__main__':
    sys.exit(main())
