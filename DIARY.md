# A Star to Share · production diary

24 December 2026, Los Angeles (PST). The hour starts at 10:34 and ends at 11:34. Times below are clock readings.

## 10:34:06 — Story and boards

Found just the brief in the project. Chose a silent performance on a snow-covered rooftop, one edible prop, two main characters and a flock. Started a Sound recording of the bird's peeps to check the audio path while boarding. Set up browser testing outside the project.

**Story**  
After struggling to crown her fir with a gingerbread star, Nib gives it up to feed a hungry finch, who comes back with a flock to turn the little tree into a living Christmas tree.

See [STORYBOARD.md](STORYBOARD.md) for the camera, poses, sound and cut times planned before drawing.

### 10:37 — Listening and layout

Listened through the new instrumental score and individual effects. Marked the long gap between the fall and the piano entrance, and the clarinet and strings near the end on the board. Chrome can render Canvas and play audio here. Prepared a browser frame sampler and measured the effect attacks in a temporary work directory. No artwork imported.

### 10:38 — Sound preparation

Saved lossless copies of the nine original Sound recordings for editing. The first browser pass will use the score alone, then I will add the timed effects against the animated contact frames.

## 10:39:00 — Playable rough cut

### 10:41:40 — First picture pass

All twelve boards play from a single time function. Took two browser contact sheets and started a real-time run through the ending. The main read is there. The arm is stiff, the crouch sinks through the snow and the pecks miss. The nearest roofs also fight the characters for attention. Fix the stage first, then work the hands, bodies and eyelines against it.

### 10:42–10:45 — Setting the stage

The continuous animatic ended by itself after 64 seconds. Measured 3,844 advancing frames, with no waiting events. Kept the first pass of the village in memory as layers with different parallax. Split the fir into six branch paintings and a separate tip, ready for the birds.

### 10:47–10:48 — Framing and controls

Replaced the temporary button row with Play, replay, mute, pause, seek and optional full screen. The player uses the audio element's current time on every frame. Checked the cover, a narrow phone viewport and the end card. Measured the stage margins every 1/30 second. I had moved the camera outside the set at the very start and end. Corrected both, eased the push into Nib's face later in the choice and left more room for the lifted biscuit. The cover, characters, type and effects are still rough.

The one-file build passed an initial offline check. It played to 4.52 seconds with sound enabled, then paused on Space.

## 10:49:00 — Character animation and contact

### 10:50–10:55 — Nib, the star and the crumbs

Drew Nib's felt hat, ear folds, coat, mittens and boots. Added planted steps, lift and overshoot, a separate back paw, hat drag, scarf movement and coordinated eye and mouth changes. She almost reaches for the star during the quiet close-up, stops and decides. The iced star now chips at the tip. The camera follows those crumbs down past the branches. The bite shapes remove five pieces from the actual drawing instead of shrinking it. I need to bring the bird's bill to each changing edge.

### 10:55–11:00 — Finch and flock

Drew a gold finch with a hinged bill and articulated feathers. Solved the body position backwards from each peck, then inspected the contact frames and moved four of them closer to the bitten edge. Added a shot at 27.2 seconds. The finch sits up after the flop, shakes the snow off its head and looks at Nib. Added an echo of the proud close-up at 49 seconds with the empty tree. Keyed six separate arrivals, then the gold bird's fan and Nib's jump.

### 11:01–11:05 — Second watch and added reaction

With all the new drawing, Chrome averaged 36 frames per second at a fixed 1920 × 1080. Measured several shot costs. Matched the backing store to the display up to 1080p and reused the background for stationary setups. A full run at 1440 × 810 averaged 59.2 fps without buffering. Added more follow-through to the scarf, hat, ear and tail. Gave the finch a fork to perch on. The space between the last bite and the departure felt empty. Gave it to a little hop and a stroke on the head. Nib and the bird get to enjoy the gift together.

### 11:06–11:08 — Contact checks

Left tracks in the snow, eased the camera going down past the branches and added a crumb in the bill between pecks. Checked the camera boundaries and numeric poses over a 60 Hz grid. Tested the 27 landings of Nib's boots and the ten food contacts. Selected six frame windows. The capture script watches the running player and copies its canvas after each chosen pose is drawn.

## 11:09:00 — Sound, lighting, staging and transitions

### 11:10 — Listening to the mix

Aligned the start of each effect, including the first landing of the biscuit, its chip and the branch springing back after removal. Listened through two complete mixes and pulled the boot noise back under the chip and the flute-like calls. From the small peep at 29.45 to the piano at 36.1 there is very little besides the air. The final MP3 measures −16.2 LUFS integrated and −1.9 dB true peak after decoding.

### 11:11–11:16 — Light and lettering

Added reflected light on the snow and a faint paper grain. Let the biscuit and the returning bird cast the same amber light. Moved the lights that were crossing the red birds' faces. Drew the title and greeting from custom letter paths. Compared small and large browser views, lowered the second line slightly and checked the greeting against the hat during the pullback. Bent the elbows more to expose Nib's smile in the insert. One browser process closed before the playback measurement completed, so I launched another run from the packaged file. Started capturing the running canvas with its audio for review.
