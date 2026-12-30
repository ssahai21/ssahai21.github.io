# The Starting Line

## First review — parked cockpit

Frame a sunrise over a Pacific Northwest mountain from the driver's seat. Use the first storyboard panel for composition. Keep the mountain visible between the windshield pillars and the road aligned with the driver's view.

App selects StartingLine. StartingLine owns the scene layout and reuses SceneIntro for Shreya Sahai and Driven by curiosity. Keep the artwork decorative and all readable content in HTML.

| Back to front | Asset boundary | Placement |
| --- | --- | --- |
| Sky and mountain | Opaque landscape with extra width for cropping | Keep the summit near the windshield center |
| Forest and road | Transparent above the treeline | Align the vanishing point with the landscape horizon |
| Cabin | Transparent windshield, pillars, mirrors and dashboard | Anchor to the bottom and sides of the viewport |
| Steering wheel | Transparent cutout with the hub as its rotation origin | Align with the instrument cluster |
| Interface | SceneIntro and space for a future ignition button | Upper left for the intro, clear dashboard area for ignition |

Use a relative viewport-height scene with absolutely positioned layers. Group the landscape and road so they crop together. Give the cabin and wheel a separate shared coordinate system. On narrow screens, reframe the cabin around the wheel and dashboard. Keep the intro independent of artwork scaling.

## Acceptance checks

- At 1440 × 900, 390 × 844 and 844 × 390, the summit, wheel hub and instrument cluster are visible without scrolling.
- The name and tagline remain legible, clear of the mirror and pillars. The dashboard has room for a Start engine control.
- Resizing keeps the horizon aligned and exposes no gaps between layers.
- Decorative artwork is ignored by screen readers. No inactive controls appear.
- Run npm run build and review the three viewport sizes before adding motion.

## Second review — ignition

Add a native Start engine button with visible keyboard focus. Support click, touch, Enter and Space. Switch from parked to starting to ready once per activation, illuminate the instruments, and announce readiness. Ignore repeat activation while starting and skip the animation for reduced motion. Driving and Workshop arrival belong to later work.

## Journey lighting

Open at the Starting Line with a golden sunrise over Mount Rainier. Reserve the pink and purple alpine sunset for the final stop, The Road Ahead.
