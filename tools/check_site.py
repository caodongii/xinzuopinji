"""Check published local URLs. Add --original to verify the unmodified snapshot."""
from pathlib import Path
from urllib.parse import unquote, urlsplit
from html.parser import HTMLParser
import argparse
import hashlib
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
local = set()
previews = set()
missing = set()


def check(page, url):
    url = url.strip()
    link = urlsplit(url)
    if link.netloc:
        return
    elif not link.scheme and link.path and '${' not in url:
        path = unquote(link.path).lstrip('/')
        if not path:
            path = 'index.html'
        local.add(path)
        if not (ROOT / path).is_file():
            missing.add((page, path))


class Links(HTMLParser):
    def handle_starttag(self, tag, attrs):
        meta = dict(attrs)
        if tag == 'meta' and meta.get('property') == 'og:image':
            ref = urlsplit(meta.get('content', ''))
            if not ref.netloc and ref.path and not (ROOT / unquote(ref.path)).is_file():
                previews.add((self.page, ref.path))
        for key, value in attrs:
            if key in {'src', 'href', 'poster', 'data-src'} and value:
                check(self.page, value)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--original', action='store_true', help='compare against site-files.sha256')
    args = parser.parse_args()
    for page in sorted(ROOT.iterdir()):
        if page.suffix not in {'.js', '.css', '.html'}:
            continue
        data = page.read_text(encoding='utf-8')
        if page.suffix == '.html':
            links = Links()
            links.page = page.name
            links.feed(data)
            links.close()
        if page.suffix == '.js':
            data = re.sub(r'/\*.*?\*/', '', data, flags=re.S)
        data = re.sub(r'download="[^"]*"', '', data)
        if page.suffix == '.html':
            data = re.sub(r'<meta\b[^>]*>', '', data, flags=re.I)
        for match in re.finditer(r'''\burl\(\s*['"]?([^'")]+)['"]?\s*\)''', data):
            check(page.name, match[1])
        # Literal paths in inline scripts, galleries and the service worker manifest.
        for match in re.finditer(r"""['"`]((?:(?:reference-)?assets/[^'"`\n<>]+|[\w.-]+)\.(?:html|js|css|webp|jpe?g|png|gif|svg|mp[34]|woff2|ttf|pdf)(?:[?#][^'"`\n]*)?)['"`]""", data, re.I):
            check(page.name, match[1])
    for page, path in sorted(previews):
        print(f'Warning: {page} -> missing og:image: {path}')
    for page, path in sorted(missing):
        print(f'{page} -> missing: {path}')
    print(f'{len(local)} distinct local paths, {len(missing)} unresolved references')
    errors = len(missing)
    if args.original:
        rows = (ROOT / 'site-files.sha256').read_text(encoding='utf-8').splitlines()
        for row in rows:
            expected, path = row.split('  ', 1)
            file = ROOT / path
            actual = hashlib.sha256(file.read_bytes()).hexdigest() if file.is_file() else 'missing'
            if actual != expected:
                print(f'{path}: expected {expected}, got {actual}')
                errors += 1
        print(f'{len(rows)} snapshot files, {errors - len(missing)} missing or changed')
    return int(errors != 0)


if __name__ == '__main__':
    sys.exit(main())
