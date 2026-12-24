# A Star to Share

A 64-second Christmas short, drawn and animated in Canvas. Nib, a field mouse in a knitted hat, has just the thing to finish her rooftop tree.

## Watch

Open **A-Star-to-Share.html** for the self-contained edition. If you're in the source archive, open **index.html**. Both work offline in a modern browser. Press **Play** once. Sound starts with the film, and the last frame stays on screen.

Click the picture to pause or continue. Move the pointer or touch the picture to bring back the controls. Use the circular arrow to replay, the speaker to mute and the bar to seek. Full screen is available in browsers that support it.

| Key | Action |
| --- | --- |
| Space | Pause or continue |
| M | Toggle mute |
| R | Start over |
| F | Toggle full screen when available |
| Left and right arrows | Jump five seconds when the slider is not focused |

## Edit

The source page loads plain scripts in order. Edit them and refresh the page. No server or build step is necessary to work on the film.

| File | What to edit |
| --- | --- |
| `STORYBOARD.md` | The original boards and changes made during production |
| `src/blocking.js` | Camera cuts, planted steps, acting, contacts and flight paths in seconds |
| `src/nib.js` | Mouse, clothes, gestures and expression drawings |
| `src/finch.js`, `src/cast.js` | Gold bird, flock, feathers and landings |
| `src/biscuit.js` | Icing, broken edges, crumbs and bite effects |
| `src/village.js`, `src/light.js` | Night sky, village, roof, tree, lighting and grain |
| `src/lettering.js` | Hand-drawn title and greeting paths |
| `src/draw.js`, `src/film.js` | Drawing functions, compositing order and poster pose |
| `src/player.js`, `src/screen.css` | Audio clock, controls and page layout |

The soundtrack is the clock. The picture is a function of time, so replaying or seeking restores each pose. For a still, pause and call `film.frame(31.37, {greeting:false})` in the browser console. The stage uses 1440 × 810 coordinates. The canvas scales up to 1920 × 1080.

## Recordings and export

Sound generated the original instrumental score, winter air, snow steps, bird calls, fluttering wings, wood taps, biscuit crunches, bell and shimmer for this film. The nine lossless recordings are under `audio/stems`. The calls are in `robin.flac`. The page plays the finished stereo mix in `audio/film.mp3`.

Optional commands, run at the project root, are listed in production order.

1. `node tools/check-motion.cjs` checks poses and contacts. Only Node.js is needed.
2. `python3 tools/mix.py` rebuilds the MP3 from the stems. This needs NumPy and FFmpeg with libmp3lame. Pass a different output filename to keep the current mix.
3. `python3 tools/standalone.py` embeds scripts, styles and the mix in **A-Star-to-Share.html** using only the Python standard library.
4. `node tools/strip.cjs` captures **six-frames.png** during a real-time run of the source page. This needs Playwright Core and Chrome. Set `CHROME_PATH` if Chrome is outside `/usr/bin/google-chrome`. Set `PAGE=A-Star-to-Share.html` to capture the standalone edition.

The strip contains six pictures in time order. There are no captions, player controls or alternate illustrations in it.
