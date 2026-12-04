#!/usr/bin/env python3
"""Read-only macOS diagnostics for this checkout's Next.js development server."""
import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--port", type=int, default=3191)
args = parser.parse_args()
if sys.platform != "darwin":
    parser.error("This command uses macOS vmmap; RSS is not an equivalent metric")
if not 1 <= args.port <= 65535:
    parser.error("Port must be between 1 and 65535")
root = Path(__file__).resolve().parents[2]
try:
    listeners = subprocess.check_output(
        ["lsof", f"-tiTCP:{args.port}", "-sTCP:LISTEN"], text=True
    ).split()
    if len(listeners) != 1:
        raise ValueError("Expected exactly one listening process")
    pid = str(int(listeners[0]))
    cwd = subprocess.check_output(
        ["lsof", "-a", "-p", pid, "-d", "cwd", "-Fn"], text=True
    ).splitlines()
    if f"n{root / 'apps/care/web'}" not in cwd:
        raise ValueError("Listener does not belong to this checkout's care web app")
    summary = subprocess.check_output(["vmmap", "-summary", pid], text=True)
    current = re.search(r"Physical footprint:\s*(\S+)", summary)
    peak = re.search(r"Physical footprint \(peak\):\s*(\S+)", summary)
    if not current or not peak:
        raise ValueError("vmmap did not return physical-footprint measurements")
    print(json.dumps({
        "app": "apps/care/web", "port": args.port, "pid": int(pid),
        "physical_footprint": current.group(1),
        "peak_physical_footprint": peak.group(1),
        "method": "macOS vmmap physical footprint, not RSS",
    }, indent=2))
except (subprocess.CalledProcessError, ValueError) as error:
    parser.exit(1, f"Unable to inspect Rikuj dev-server memory: {error}\n")
