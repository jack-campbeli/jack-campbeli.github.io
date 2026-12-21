# Pip animation fidelity baseline

The reference is the first resting pose of the approved 208-frame sneeze. At **40 CSS pixels** wide, Pip should keep the same orange felt texture, black eye highlights, navy seams and clean brim through idle, the click flip, the sneeze and both returns to idle. Review the whole motion at normal speed first. Use enlarged captures to diagnose problems.

![Firefox at 2x showing idle, the flip at frames 0, 12, 24, 41 and 47, then the first sneeze pose](screenshots/pip-fidelity.png)

Left to right, the strip shows idle, the flip at poses 0, 12, 24, 41 and 47, and sneeze pose 0. All captures use the same drift phase. Pose numbers below start at zero.

## Artwork and timing

| State | Source and layout | Behavior |
| --- | --- | --- |
| Idle | First tile of `pip-cap.webp` with separate `pip-eyes.webp` | 4.6 s drift, 6.8 s blink and hover gaze |
| Click or tap | 880 × 3696 sheet, 4 columns of 12, read down each column | 48 poses targeting 1380 ms, then return to the same resting tile |
| Eye occlusion | `pip-eye-mask.webp`, 78 × 3888, vertically stacked | One 78 × 81 mask per flip pose. Match the gaze to the brim during poses 12–18 |
| Sneeze | `pip-sneeze.webp`, 3520 × 4004, 16 columns by 13 rows, read across | 208 poses at 60 fps with baked eyes. Lazy load after 20–40 s of inactivity and repeat after 60–100 s of continued quiet |
| Loading, reduced motion or unavailable flip | `pip.webp`, 188 × 195, plus eyes | Keep the resting pose. A click can blink for 370 ms. Reduced motion skips both animation sheets |

Use one 3D cap with continuous felt across every side. Keep Pip's asymmetry and the existing catch lighting. Generate the eye mask from the same depth test as the hat. Check that both eyes track the cap and disappear behind the brim where appropriate. Never overlay a second hat.

## Rendering recipe

1. Render at 4× in a 240 × 336 plane with Pip's body origin at (26, 112). Pad the original 232 × 256 flip plane by 4 units on each side, 51 above and 29 below **before** resizing.
2. Use Lanczos3 to reduce the 960 × 1344 render to **220 × 308 per pose**. Use the same finish on all poses, including rest. For each nontransparent pixel, subtract the Gaussian low pass (σ 1.65 px) from RGB. Weight the differences by 0.30, 0.55 and 0.15. Multiply the sum by 0.85, clamp to ±16 and add it equally to RGB. Average the source alpha with its σ 0.65 px blur. Leave fully transparent pixels clear.
3. Pack WebP with quality 88, alpha quality 100, smart chroma subsampling and effort 5. First and last rendered poses must match before compression. Verify that the mask and animation indices still agree after packing.
4. Use the common plane in [Pip.module.css](../src/components/Pip.module.css) and [preparePipCanvas](../src/components/pipCanvas.ts). Round each tile dimension after multiplying by `min(1, devicePixelRatio / 2)`. At 1× this yields 110 × 154. At 2× and above retain all 220 × 308 samples. CSS applies the final 40 / 188 scale. Both motions draw one tile per pose. Keep the flip canvas at tile size and use that pose's index for the brim mask and gaze. During idle the first tile stays painted.
5. The local authoring workspace uses `Pip studio/fidelity/render.cjs` with the model and rasterizer in `Pip studio/felt-site/`. Those authoring files live outside this website repository. The site builds directly from the WebPs.

## Verify a change

From the website root on Node 20, run the following commands. The manifest records the five shipping assets. Review intentional artwork changes before regenerating it.

```sh
shasum -a 256 -c docs/pip-assets.sha256
npm run build
npm run preview -- --host 127.0.0.1 --port 4389 --strictPort
```

- Compare rendered header pixels in Firefox on macOS at 1×, 1.5×, 2× and 3×. Check Chrome at desktop and narrow widths in both themes. Review one full blink, the flip from launch through reset, and the sneeze with its airborne cap. Look for changes in apparent texture, clipped edges, flicker, double caps, or movement of the header text.
- Test the first flip after a fresh load and at least three replays **without pausing or seeking**. Sample the painted tile and eye mask on every browser refresh. Expect all 48 poses in order, allowing repeats. Check the column boundaries at 11 → 12, 23 → 24 and 35 → 36. The normal cadence is 28.75 ms per pose. After a brief stall, advance one pose per refresh until caught up. Limit lag to four poses (115 ms). When refreshes remain too slow to show every pose, allow skipped poses with the matching mask and finish on the first refresh at or after 1495 ms at the latest. Report actual duration and gaps. Still captures alone cannot verify smooth playback.
- In a local test at 60 or 120 Hz, introduce a single 100 ms main-thread pause 350 ms after clicking. Confirm all 48 poses still appear in order, including 12–14 as the brim crosses the eyes. Log other pauses separately. Repeat with the first click and three replays.
- For a repeatable check, pause drift and blink at 1800 ms with the pointer away. Capture idle, flip pose 0 at time zero, the reset, and sneeze pose 0 at the same drift. Crop the same 43 × 46 CSS px region around Pip in each screenshot. In the 1100 × 600 Firefox test viewport the crop begins 2 px to the right of the floored button x coordinate and 28 px below the viewport top.
- In grayscale, sum squared differences to the right and bottom neighbors over the crop, omitting the last row and column. Divide idle's sum by sneeze pose 0's sum. **Target 0.90–1.10** at matching density and phase. This local regression check measures edge energy, not perceived sharpness. Comparing different poses or raising contrast alone can give misleading results.
- For the same frozen drift phase, require a mean absolute RGB change below 0.5 on the 0–255 scale between idle and flip start. After the reset, the idle crop should match exactly. Check the last animated pose separately for a visible pop.
- Test click, touch, Space, Enter, immediate replay and interruption before launch and during flight. Confirm the flip starts with one seated cap. Check hidden tabs, reduced motion, asset failures, display density changes and return to idle.

### Reference measurements

Firefox 162 on macOS, 1100 × 600 CSS px, light theme, no hover. Each ratio compares the resting pose of the named state with sneeze pose 0. These are measured values for this render.

| Display density | Idle / sneeze | Flip start / sneeze | Reset |
| --- | ---: | ---: | --- |
| 1× | 0.952 | 0.953 | Exact |
| 1.5× | 0.961 | 0.961 | Exact |
| 2× | 0.958 | 0.958 | Exact |
| 3× | 0.971 | 0.971 | Exact |

For future work, keep the approved sneeze as the control. Save the old and new captures with the same phase, density and viewport. Document any deliberate change to this reference alongside the corresponding artwork.
