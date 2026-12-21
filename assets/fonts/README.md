# Fonts

[Fraunces](https://github.com/undercasetype/Fraunces) and [Manrope](https://github.com/googlefonts/manrope), both under the SIL Open Font License (see the `OFL-*.txt` files).

The files are trimmed copies of the variable fonts in [google/fonts](https://github.com/google/fonts) (`ofl/fraunces`, `ofl/manrope`). They keep only the characters the site uses, so each page loads about 88 KB of fonts instead of about 166 KB.

Made with [fonttools](https://github.com/fonttools/fonttools) (`pip install fonttools brotli`):

```sh
U="U+0020-007E,U+00A0-00FF,U+011E-011F,U+0130-0131,U+015E-015F,U+2013-2014,U+2018-201E,U+2022,U+2026,U+20BA,U+2190-2193,U+2197,U+2212"

# Fraunces: fix the SOFT and WONK axes at their defaults, keep weight 300–900 and opsz
fonttools varLib.instancer "Fraunces[SOFT,WONK,opsz,wght].ttf" SOFT=0 WONK=0 wght=300:900 -o fraunces.ttf
pyftsubset fraunces.ttf --unicodes="$U" --flavor=woff2 --name-IDs='*' --output-file=Fraunces.woff2

pyftsubset "Manrope[wght].ttf" --unicodes="$U" --flavor=woff2 --name-IDs='*' --output-file=Manrope.woff2
```

If the site gets a character outside this list (for example another language), add it to `U` and run the commands again.
