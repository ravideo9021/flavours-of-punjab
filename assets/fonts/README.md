# Fonts

All three typefaces are under the SIL Open Font License 1.1 (see `OFL.txt`) and
self-hosted through `next/font/local` in `app/layout.js`.

| File | Typeface | Used for |
|---|---|---|
| `Gloock-400.woff2` | Gloock | Headings, the wordmark, prices |
| `SchibstedGrotesk-Variable.woff2` | Schibsted Grotesk (variable, weights 400–900) | Body text, labels, buttons |
| `TiroGurmukhi-400.woff2` | Tiro Gurmukhi | Punjabi (Gurmukhi) lettering |

Gloock and Schibsted Grotesk are the Google Fonts Latin files reduced with
`pyftsubset` to the characters the site uses, without hinting (about 15 KB and
37 KB). Tiro Gurmukhi is the Gurmukhi subset and is only downloaded on pages
that show Gurmukhi text. Neither Latin font has a ₹ glyph, so the rupee sign is
drawn by the visitor's system font.

To add a character (for example a new accented letter), re-run `pyftsubset` on
the original file with a wider `--unicodes` list, e.g.

    pyftsubset gloock-latin-400-normal.woff2 --flavor=woff2 --no-hinting \
      --layout-features="kern,liga,calt,locl,case,lnum,pnum,tnum,ss01,ss02" \
      --unicodes="U+0020-007E,U+00A0-00FF,U+2013-2014,U+2018-201E,U+2022,U+2026,U+2122,U+2192,U+2197" \
      --output-file=Gloock-400.woff2

The original files are in the `@fontsource/gloock`,
`@fontsource-variable/schibsted-grotesk` and `@fontsource/tiro-gurmukhi` npm
packages.
