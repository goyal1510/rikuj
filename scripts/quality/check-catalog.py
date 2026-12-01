#!/usr/bin/env python3
"""Ensure installed direct dependency pins have one runtime catalogue owner."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
text = (ROOT / 'pnpm-workspace.yaml').read_text()
section = text.split('\ncatalog:\n', 1)[1]
catalog = {}
for line in section.splitlines():
    if line and not line.startswith(' ') and not line.startswith('#'):
        break
    if not line.strip() or line.lstrip().startswith('#'):
        continue
    match = re.fullmatch(r'  ("[^"\n]+"):\s*("[^"\n]+")', line)
    if not match:
        raise SystemExit('Catalogue entries must use explicit JSON-quoted names and exact versions.')
    name, version = map(json.loads, match.groups())
    if name in catalog:
        raise SystemExit('Duplicate catalogue entry: ' + name)
    catalog[name] = version
pins = json.loads((ROOT / 'docs/architecture/toolchain/pins.json').read_text())['packages']
used = set()
for file in [ROOT / 'package.json', *ROOT.glob('apps/*/*/package.json'), *ROOT.glob('packages/*/*/package.json')]:
    manifest = json.loads(file.read_text())
    for group in ['dependencies', 'devDependencies', 'optionalDependencies']:
        for name, value in manifest.get(group, {}).items():
            if value == 'workspace:*':
                continue
            if value != 'catalog:' or name not in catalog:
                raise SystemExit(str(file.relative_to(ROOT)) + ': dependency bypasses catalogue: ' + name)
            if name not in pins or catalog[name] != pins[name]['version']:
                raise SystemExit('Installed catalogue differs from selected metadata: ' + name)
            used.add(name)
if used != set(catalog):
    raise SystemExit('Catalogue has unused speculative entries.')
print(f'Catalogue passed: {len(used)} consumed exact direct pins; internal workspace links and peer compatibility ranges stay separate.')
