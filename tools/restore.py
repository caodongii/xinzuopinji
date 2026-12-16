"""Restore missing original files from the public site. Never replace edited files."""
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory
from time import sleep
from urllib.parse import quote

ROOT = Path(__file__).resolve().parents[1]
SOURCE = 'https://djw-portfolio.surge.sh/'


def retrieve(item):
    digest, name = item.split('  ', 1)
    path = Path(name)
    if path.is_absolute() or any(part.startswith('.') for part in path.parts):
        return f'Unsafe path: {name}'
    target = ROOT / path
    if ROOT not in target.resolve().parents or target.is_symlink():
        return f'Unexpected destination: {name}'
    if target.is_file():
        if sha256(target.read_bytes()).hexdigest() != digest:
            return f'Kept changed file: {name}'
        return None
    target.parent.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=target.parent) as temp:
        part = Path(temp) / 'download'
        for attempt in range(4):
            if attempt:
                sleep(2 ** attempt)
            url = SOURCE + quote(name) + (f'?v={digest[:8+attempt]}' if attempt else '')
            response = subprocess.run(['curl', '-fsS', '--max-time', '180', '-o', str(part), url])
            if response.returncode:
                error = f'curl exit {response.returncode}'
                continue
            actual = sha256(part.read_bytes()).hexdigest()
            if actual == digest:
                target.hardlink_to(part)
                return None
            error = f'expected {digest}, got {actual}'
    return f'{name}: {error}'


if __name__ == '__main__':
    rows = (ROOT / 'site-files.sha256').read_text(encoding='utf-8').splitlines()
    with ThreadPoolExecutor(max_workers=6) as pool:
        issues = [msg for msg in pool.map(retrieve, rows) if msg]
    for issue in issues:
        print(issue, file=sys.stderr)
    print(f'{len(rows) - len(issues)}/{len(rows)} files verified')
    sys.exit(int(bool(issues)))
