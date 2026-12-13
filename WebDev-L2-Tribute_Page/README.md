# Ada Lovelace: A Tribute

A scroll-driven, cinematic tribute to Ada Lovelace (1815–1852), built with HTML, CSS, JavaScript and Three.js.

## Scenes

1. **Lens:** Ada’s portrait in a glass lens that you dive through.
2. **Idea:** five lines that light up one at a time.
3. **Life:** a short biography.
4. **Timeline:** a rotating 3D ring of six dates, from 1815 to 1979.
5. **Note G:** a brass gear column over a wave of light points. It is an artistic impression, not a model of the Analytical Engine.
6. **Symbols:** her idea that the engine could work with more than numbers, as symbols fly past.
7. **Book:** a book that opens to her Jacquard-loom quote.
8. **Closing:** links for further reading.

## Project structure

```
.
├── index.html   # page, styles and script
├── ada.jpeg     # portrait (add this yourself)
└── README.md
```

## Getting started

There is nothing to install or build. Open `index.html` in a current browser, or start a local server:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>.

You need an internet connection to load Three.js (r128, from cdnjs) and the Google Fonts (IM Fell English and Karla). If Three.js fails to load, the page still works without the 3D wave and gears.

## Portrait

Save the portrait as `ada.jpeg` next to `index.html`. Use a public-domain or properly licensed image, such as [this one on Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Ada_Lovelace_portrait.jpg). If the file is missing, the lens shows the initials “A.L.”.

## Customising

- **Colours:** edit the variables in `:root`. The 3D colours are set separately in the script.
- **Timeline:** edit the `events` array and the matching `<b>` panels. The ring is laid out for six dates, so a different number also means changing `60deg`, `-300deg` and `*5`.
- **Scroll speed:** change `--h` on a section (the default is `300vh`). A larger value makes the scene play more slowly.

## Accessibility

With “reduce motion” turned on, the wave and gears stop moving on their own. Scroll-driven effects still play.

## Further reading

- [Ada Lovelace on Wikipedia](https://en.wikipedia.org/wiki/Ada_Lovelace)
- [Ada Lovelace on Britannica](https://www.britannica.com/biography/Ada-Lovelace)

## Author

Asif