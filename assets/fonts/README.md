# Fonts

All three files are under the SIL Open Font License 1.1 (see `OFL.txt`) and
self-hosted through `next/font/local` in `app/layout.js`.

| File | Typeface | Used for |
|---|---|---|
| `AnekLatin-Variable.woff2` | Anek Latin (variable: width 75–100, weight 400–800) | Headings in condensed capitals (`font-stretch: 75%`), body text and buttons at normal width |
| `AnekGurmukhi-Variable.woff2` | Anek Gurmukhi (same axes) | Punjabi (Gurmukhi) lettering, and the rupee sign ₹ |
| `GeistMono-Variable.woff2` | Geist Mono (weight 400–600) | Labels, times, prices and notes |

Anek is one design for many Indian scripts, by Ek Type (Mumbai), so the
English and Punjabi words share the same shapes. The Latin file has no ₹; it
comes from the Gurmukhi file, which is listed after it in every font stack
and declares `U+20B9` in its `unicode-range`.

The files are the Fontsource builds (`@fontsource-variable/anek-latin`,
`@fontsource-variable/anek-gurmukhi`, `@fontsource-variable/geist-mono`),
reduced with fontTools to the characters and axis ranges the site uses:

```python
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset

font = TTFont("anek-latin-latin-standard-normal.woff2", lazy=False)
opts = subset.Options(); opts.flavor = "woff2"; opts.layout_features = ["*"]; opts.hinting = False
sub = subset.Subsetter(opts)
sub.populate(unicodes=subset.parse_unicodes(
    "U+0020-007E,U+00A0-00FF,U+2013-2014,U+2018-201E,U+2022,U+2026,U+20B9,U+2190-2193,U+2197"))
sub.subset(font)                      # subset first, then trim the axes
font = instancer.instantiateVariableFont(font, {"wght": (400, 800), "wdth": (75, 100)})
font.flavor = "woff2"; font.save("AnekLatin-Variable.woff2")
```

The Gurmukhi file uses `U+0A01-0A76,U+20B9,U+25CC,U+0964-0965,U+200C-200D`
and the same axis ranges; Geist Mono keeps ASCII plus a few punctuation marks
and weights 400–600. Add characters to the list and re-run to support more.
