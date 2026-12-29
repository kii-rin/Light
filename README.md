# Magnetic Field Simulator

**Live sites**
- Magnetic Field Simulator: https://kii-rin.github.io/Light/
- Magnetic Orbitals, interactive: https://kii-rin.github.io/Magnetic-orbitals/

**Repositories**
- https://github.com/kii-rin/Light
- https://github.com/kii-rin/Magnetic-orbitals

Make light art with a virtual ferrocell. Arrange magnets, set a ring of LEDs, and the glowing pattern is computed from the physics. Save it as SVG or PNG, share a link, or print a 1:1 template to rebuild the setup with a real ferrocell.

Open `index.html` (or the GitHub Pages site). It is a single self-contained file, installable as an app, and works offline after the first visit.

## Version

**v4.16** — pulse icon.
- **Pulse icon** in the header, right after mute: the same switch as Pulse in the Light tab, kept across designs.
- **Pause** now stops only the turning; the pulse and its drum keep going.
- Logo removed from the header; on phones the buttons spread across the full width.

**v4.15** — triangle magnets.
- **Triangle magnets:** pick Round or Triangle for a selected magnet; Turn rotates it. Exact field from its two charged pole faces. Shows in outlines, CSV, placement template and Instructions ("shape": "triangle", "turn").
- **Triangles** section with 15 designs: points facing each other, wheels, Star of David, Sierpinski, Tetractys and more.

**v4.14** — eye shows the lights again.
- The eye button shows the LED dots again, along with the light ring and the magnet labels. LED lights in exports still shows them too.

**v4.13** — About tab.
- **About** tab: what this project is, the Ferrocell and its inventor Timm A. Vanderelli, why the lines appear, and credits for the research and tools used.
- Physics tab cites Gardi and Snyder 2024 by name; video library license notice restored.

**v4.12** — new name, cleanup.
- **Renamed to Magnetic Field Simulator** (page title, header, exports, installed app name).
- **Leftovers removed:** an old zoom system and hidden stand-in controls that no longer did anything, settings that were saved but never read back, and the unused `cyl.js` file.

**v4.11** — transparent background, LED preview.
- **Transparent background (PNG)** switch under LED lights in exports: PNG exports keep only the lines, with no black background. MP4 can't be transparent; SVG already has no background.
- **LED lights in exports** now also shows the LEDs in the main view, so you see what the export will contain.

**v4.10** — Pulse tidy-up.
- **Pulse has its own switch** (Pulse · on/off) below Turn, so it isn't mistaken for a turn mode, with a short note: Pulse shows the field's flow direction (its magnetic flux): out of the N side, along the paths, and into the S side.
- **Drum timing slider removed;** the drum keeps its automatic correction for the device's sound delay.

**v4.9** — fresh start, kept color.
- **Keep this color for every design** (Light tab, under the colors): while on, picking another design keeps the current color, so designs can be compared in the same color.
- **Every restart starts from the defaults:** Flower, its own colors, Lights turning, Pulse off, drum timing 0, LED lights in exports off, design groups collapsed. Nothing is read back from earlier visits; shared links still open the exact design.

**v4.8** — Pulse and Direction.
- **Direction** color: lines are red where the field points up (out of N faces) and blue where it points down (into S faces). Instructions: `"colors": "direction"`.
- **Pulse** (Light tab, next to Lights / Magnets, works with either): one glow per beat, every 3 s (20 per turn, loops stay seamless). It starts around the N magnets, runs along the paths, and is drained as it reaches the S side; its reach grows outward from the magnets, so far-out lines don't flash on the beat. Soft start and end; the whole line pulses so it stays sharp; the glare over the poles stays still. Instructions: `"lights": {"pulse": true}`.
- **Pulse drum:** a deep leather-drum hit exactly as each glow starts (scheduled ahead for the device's sound delay). Chimes stay off while Pulse is on.

**v4.5** — export names and sizing.
- **File names** use the design (or job) name and light colors: `Flower - Silver-gold - 4000px.png`, `Flower - Silver-gold - 4K - 10 min.mp4`, `Flower.svg`, `Flower - build.csv`, `Flower - placement template.svg`.
- **SVG:** a readable note at the top lists the pens in drawing order and the true size; the drawn lines are scaled so their longer side is exactly 7 in, centered on the Letter page.
- **Solid white** lights next to Warm white (`"pure"` in Instructions).
- **American English** throughout the app and README (color, center, gray, millimeters …).

**v4.4** — Silver/gold lights: one color choice where LEDs alternate silver and gold (replaces the separate Gold and Silver). SVG export gives two pens, gold then silver. Instructions: `"colors": "silvergold"`.

**v4.3** — SVG ready for Silhouette / Illustrator.
- **US Letter page:** the SVG is 8.5 × 11 in (215.9 × 279.4 mm), design centered and scaled to fit a 7.5 in square, lines 0.4 mm. No background rectangle, so cutters and plotters only draw the lines.
- **Illustrator-friendly groups:** no blend mode (lines were showing as transparent), one top-level group per pen named like `pen-1_pale-sky-blue_afe4ff`; in Illustrator use Layers menu → Release to Layers (Sequence) to turn them into layers. Clearer color names (true grays only are "silver").
- **Downloads inside Claude:** exports also work when the app is opened as a Claude artifact; elsewhere they download as before.

**v4.2** — pen-plotter SVG.
- **SVG export is layered by pen color:** one layer per exact color, labelled with a color name and hex (e.g. "1 · violet #b552ea"), readable as layers in Inkscape and AxiDraw-style plotters. The export message and the file's description list the pens in order.
- **Order for dark paper:** dimmest colors first, brightest last, so bright ink lands on top. Inside each layer lines go from the outside in, each starting where the pen just stopped. Line positions are unchanged.
- **Gold and Silver lights** added to the color choices (combined into Silver/gold in v4.4).

**v4.1** — cleanup.
- **Physics → How close to a real cell:** rewritten in four short points. The shapes come from the real field, not design; the glow rule is the same reflection test published ferrocell simulations use to match photos; one LED over one magnet draws a circle within 2–3 %, egg-shaped when the LED is low.
- **Exports:** PNG 2000 px button and "Fade line ends in SVG" removed; LED lights in exports are off by default; MP4 buttons are now 2K (H.264) left, 4K (HEVC) right.
- **Designs:** removed four near-copies (Cyclohexane, Ammonia, Sulfur trioxide, Borazine), each within 2 mm of another design's layout. 112 designs.

**v4** — instructions.
- **Instructions box** (Build tab): paste a job and press **Run** to apply it and export. **Copy current** fills the box with what's on screen (design, magnets one per line, lights, physics, pose, export), ready to edit.
- **Format** (JSON, every part optional):
  `{"name": "Flower test", "magnets": [{"x": 0, "y": 0, "d": 14, "pole": "N"}], "lights": {"count": 12, "radius": 78, "height": -50, "colors": "rainbow", "frame": "circle", "turn": "lights"}, "physics": {"magnetHeight": 10, "gap": 3, "glass": 1, "eyeDistance": 300, "refraction": 1, "brightness": 100}, "pose": 0.25, "export": {"type": "mp4", "quality": "4k", "turns": 10}}`
  - `export`: `{"type": "png", "size": 2000 | 4000 | 8192}`, `{"type": "svg"}`, or `{"type": "mp4", "quality": "4k" | "h264", "turns": 1 | 10 | 60}`.
  - `pose` is the position in the turn (0–1). `inner` on a magnet makes it a ring.
- `design` (optional) starts from a design's defaults. Magnets are always N52.
- The exported file takes the job's `name`, and **Copy current** keeps that name until another design is picked. Mistakes get a clear message and change nothing.
- When the box is empty it shows a complete example with every setting.
- The same text is meant for a server tool later (`window.fmsJob(text)` runs a job from a script).

**v3.5 (stable)** — sound tuned.
- **Touches further from the center ring louder.** The innermost layer plays at 1/(number of layers), so busy designs stay as loud as simple ones.
- **Medium volume**, with a limiter so overlapping strikes stay clean.
- **Easier design changes:** the left and right tap areas run the full height of the picture, and swiping left or right changes the design.
- **Full screen shows the design's name** for 3 seconds when it opens.
- **Code cleanup:** removed leftovers from earlier versions (the old guided explainer, the bar magnet, share-link code, glow-SVG export, test hooks). Nothing changes in use; the file is about 11 KB smaller.

**v3** — sound.
- **Speaker button** (top bar) turns sound on; it plays while the design turns.
- **A singing bowl rings each time glowing lines touch and reconnect.** The moment is calculated from the same maths as the picture: for each LED the lines are where f = u·t − v·t = 0, and two lines touch exactly when a saddle point of f passes through 0. No guessing from the image, so sound and picture stay in step.
- **Each sound sits left or right** where the touch happens.
- **Picking a design starts from its defaults.** Settings changed while exploring (Physics, light frame, colors, brightness) no longer carry over to the next design; only the Turn choice (Lights or Magnets) is remembered.
- **One bowl, 288 Hz** (D in 432 tuning), with the soft, slightly beating overtones of a real bowl.

**v2.2** — full screen on phones.
- **iPhone:** Safari can't go real full screen, so the focus button opens a full-screen view instead (no top bar, pure black, picture only). Add the app to the Home Screen to hide Safari's bars too.
- **Android and all full screens:** tapping the left or right edge changes the design; a ✕ (top right, fades after 3 s) leaves full screen.
- **Reset** (Light tab, next to Turn): back to the starting pose and the default turn, paused — reset, then export for a consistent image. PNG always saves exactly the frame you see.

**v2.1** — turning magnets and a truer yin-yang.
- **Turning magnets.** Light tab → Turn: Lights or Magnets (magnets turn like a turntable under a still LED ring). Your choice is remembered; Yin and yang and Twin start with turning magnets.
- **Yin and yang** now has opposite halves (N ring with S dot, S ring with N dot) inside a 96 mm ring; the old same-pole layout is **Twin**, with the two rings touching (figure-8).

**v2** — GPU rendering and motion.
- **GPU drawing (WebGL 2).** The live picture, PNG and video are drawn on the graphics card, pixel by pixel, from the exact magnet field and the same glow condition as before. The three always match. Brightness scales every pixel evenly (default set between the old PNG and the first GPU version).
- **Rotating LEDs.** The LED ring turns slowly while the magnets stay still (one full turn per 60 s). Play/pause sits in the top bar.
- **Video export (MP4).** One full turn that loops seamlessly, as **4K master (HEVC, 3840 px)** or **H.264 2160 px** (plays everywhere). Length 1, 10 or 60 turns: extra turns reuse the encoded frames, so they add almost no time (file size grows with length). Progress with time left, and a Stop button.
- **PNG 2000 / 4000 / 8K** from the GPU, drawn in bands under Safari's canvas limit and written as one PNG (bands are pixel-identical to a single render).
- **Eye button** shows or hides magnets and LEDs (hidden by default).
- **Full screen** with the focus button: the picture only, on pure black; the design name and pointer appear on mouse movement or design change and fade after 3 s.
- **Pure black background**; simpler Build tab (template and CSV hold all positions); glow SVG removed.

v1.7: 115 examples in twelve groups (Classic, Sacred geometry, Mathematical, Ring magnets, Fractal, Body and nature, Ancient symbols, Religious symbols, Astrology, 43 Molecules, 4 Crystals with small ones enlarged to fill the dish, 12 Elements as Bohr atoms) whose lines all close into loops.

## Features
- Drag, add, flip, resize magnets; symmetry groups (2–8) that move together
- LEDs on a circle (default) or evenly spaced along a square frame: count, size, height, turn, colors, brightness
- Measure: tap any point to read the exact field (Bx, By, Bz, |B|), needle tilt, and how close it is to each LED's glow condition
- Physics settings: magnet height H, gap G, bottom glass g, eye/camera distance D, fluid refractive index n, alignment field B0
- Build files: 1:1 printable placement template and CSV of all magnet, LED and eye positions
- Undo/redo, autosave, precise-lines SVG, GPU PNG (2000/4000/8K) and MP4 video export
- Sound: a singing bowl rung by the touching lines as the design turns

## Model
Units are millimeters; origin at the center of the fluid layer; z points toward the viewer.

**Magnets.** Upright cylinders (or rings) with uniform axial magnetization, grade N52, remanence Br = 1.44 T, centered at depth z_c = H/2 + G + g below the fluid. The field of each is computed exactly (Derby & Olbert, *Am. J. Phys.* 78, 229 (2010)). With ρ the distance from the axis, z the height above the magnet center, a the radius, b = H/2, z± = z ± b:

```
B_rho = (Br/pi) [ a+ C(k+,1,1,-1) - a- C(k-,1,1,-1) ]
B_z   = (Br/pi) * a/(a+rho) * [ b+ C(k+,g^2,1,g) - b- C(k-,g^2,1,g) ]
a± = a / sqrt(z±^2 + (rho+a)^2)      b± = z± / sqrt(z±^2 + (rho+a)^2)
g  = (a-rho)/(a+rho)                 k± = sqrt( (z±^2 + (a-rho)^2) / (z±^2 + (a+rho)^2) )
```
C(kc, p, c, s) is Bulirsch's generalised complete elliptic integral. A ring is the outer cylinder minus the inner one; south-up magnets flip the sign; fields add.

**Needles.** Direction t = B/|B|; alignment L(|B|/B0) with L(x) = coth x − 1/x.

**Light.** LED k at (R cos φk, R sin φk, Z), φk = φ0 + 2πk/N (circle), or at arc length (k/N + φ0/2π)·8R along a square of half-side R, starting at (R, 0) (square); eye at (0, 0, D). At a fluid point P: d = unit(P − LED), o = unit(eye − P). Inside the fluid (flat glass) each direction keeps its sideways part divided by n.

**Glow condition** (Keller cone; Tufaile et al., *Condensed Matter* 6, 30 (2021)): P glows for LED k when

```
f(P) = o'·t − d'·t = 0
```
The picture draws f = 0 for every LED (marching squares on a 170×170 grid over 120 mm). Line width ≈ 0.022/|∇f| (capped at 0.9 mm so near-saddle points don't swell into blobs) and brightness ∝ L are visual choices.

**Framing.** After each change the view is fitted so every line ends inside the canvas (a coarse pass finds how far the lines reach, then the picture is drawn over that square, 60–440 mm wide). LED dots are shown only when fully inside.

**Line ends.** Lines are followed until the needles' alignment L drops below 0.1 % (about 0.05 mT), far enough that every line in the included examples closes into a complete loop; faint parts fade with L on screen and in PNG.

**Export.** Both are re-rendered on a 600×600 grid (0.2 mm cells). SVG: only complete, closed glow-condition loops f = 0 (no open line ends), as clean, continuous vector paths in millimeters (one path per LED, uniform 0.28 mm stroke, screen blending so crossings brighten), with no glow effect; an optional "Fade line ends" switch makes each line dim with needle alignment L instead of stopping where L < 4 %. SVG · glow: the same soft, fading look as the PNG kept as vector shapes (blur filter and screen blending; best in a web browser). PNG: the on-screen look, drawn natively at 2000 or 4000 px.

**Accuracy.** The field formula is exact for ideal magnets and agrees with the on-axis closed form and the far-field dipole. Line *positions* depend on geometry (magnet positions and sizes, H, G, g, LED positions, eye position) and n, not on magnet strength. Points for LEDs and eye, the needle scattering model, and the fluid's refractive index are the main approximations; widths and brightness are not quantitative.

### Export precision (v1.4)
- **SVG · precise lines** is traced: each glow line is followed along the exact field (every node lies on the line) and written directly as cubic curves within 0.02 mm. One continuous closed path per line; files are 5–8× smaller than the old grid version.
- **PNG** is computed on a finer grid as the size grows (2000 px → 600 cells, 4000 px → 1000, 8K → 2000) and now offers **8K (8192 px)**. Very large images can exceed phone browser limits; use a computer for 8K.
- Since v2 the live preview and PNG are drawn by the GPU; the precise-lines SVG is unchanged.
