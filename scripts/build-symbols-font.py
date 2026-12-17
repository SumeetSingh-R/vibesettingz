#!/usr/bin/env python3
"""Cuts the symbols font down to the planet, sign and aspect symbols the site draws.

The full Noto Sans Symbols file is 60 KB and holds thousands of shapes; the site uses under thirty.
Run this again whenever a new symbol is added to SYMBOLS below (and to the page that shows it):

    pip install fonttools brotli
    python3 scripts/build-symbols-font.py

It writes web/src/fonts/symbols.woff2 and prints the unicode-range line for web/src/fonts.css.
web/test/fonts.test.mjs fails if a symbol used by the site is missing from that line.
Noto Sans Symbols is under the SIL Open Font License, which allows a cut-down copy.
"""
from fontTools import subset
from fontTools.ttLib import TTFont
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / 'node_modules/@fontsource/noto-sans-symbols/files/noto-sans-symbols-symbols-500-normal.woff2'
OUT = ROOT / 'web/src/fonts/symbols.woff2'

SYMBOLS = (
    '♈♉♊♋♌♍♎♏♐♑♒♓'      # the twelve signs
    '☉☽☿♀♂♃♄♅♆♇☊☋'      # planets and the Moon's two nodes
    '☌☍△□⚹'              # aspects: conjunction, opposition, trine, square, sextile
)

options = subset.Options()
options.flavor = 'woff2'
options.layout_features = []
options.name_IDs = [1, 2, 4, 6]
options.notdef_outline = True
font = TTFont(SOURCE)
have = set(font.getBestCmap())
# The source font has no shape for a few of these (the Sun, the triangle and the square). Those were
# always drawn by the device's own font, and still are: they are simply left out of the range.
absent = [c for c in SYMBOLS if ord(c) not in have]
SYMBOLS = ''.join(c for c in SYMBOLS if ord(c) in have)
subsetter = subset.Subsetter(options)
subsetter.populate(unicodes=[ord(c) for c in SYMBOLS])
subsetter.subset(font)
font.flavor = 'woff2'
font.save(OUT)
print(f'{OUT.relative_to(ROOT)}: {OUT.stat().st_size} bytes, {len(SYMBOLS)} symbols')
if absent:
    print('left to the device font: ' + ' '.join(absent))
print('unicode-range: ' + ', '.join(f'U+{ord(c):04X}' for c in sorted(set(SYMBOLS))) + ';')
