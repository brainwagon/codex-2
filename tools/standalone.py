"""Assemble the local, one-file version with exactly the same assets as index.html."""
import base64
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]

def build():
    page = (ROOT / 'index.html').read_text()
    css = (ROOT / 'src/screen.css').read_text()
    page = page.replace('<link rel="stylesheet" href="src/screen.css">', f'<style>\n{css}</style>')
    def script(match):
        path = ROOT / match[1]
        return f'<script>\n/* {match[1]} */\n{path.read_text()}\n</script>'
    page = re.sub(r'<script src="(src/[a-z]+\.js)"></script>', script, page)
    recording = base64.b64encode((ROOT / 'audio/film.mp3').read_bytes()).decode('ascii')
    page = page.replace('src="audio/film.mp3"', f'src="data:audio/mpeg;base64,{recording}"')
    assert 'src="src/' not in page and 'href="src/' not in page
    target = ROOT / 'A-Star-to-Share.html'
    target.write_text(page)
    print(target.name, target.stat().st_size, 'bytes')

if __name__ == '__main__':
    build()
