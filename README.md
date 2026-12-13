# Portfolio
My portfolio

## Airmail verification

The Playwright suite opens `airmail-mockup.html` from the current checkout. The Next.js homepage is a separate design. No local server is needed. The opening uses local fonts and artwork. The Fleurish screenshots still require an internet connection.

The opening illustrations come from Wikimedia Commons ([balloon](https://commons.wikimedia.org/wiki/File:Montgolfier_1783_LA2-Blitz-0246_blank.jpg), [swallow](https://commons.wikimedia.org/wiki/File:Swallow_Illustration.jpg), [rose](https://commons.wikimedia.org/wiki/File:Black_and_White_Dog_Rose_Drawing.jpg)). The Latin font files come from Google Fonts, with their licenses in `assets/fonts/`.

From the repository root, install dependencies and the pinned Chromium headless browser, then run the checks.

```sh
npm ci
npx playwright install chromium --only-shell
npm run verify
```

The suite checks the stamp, envelope, scrolling, project cards, experience rows, archive navigation, keyboard focus and reduced motion. Desktop uses a mouse at 1366×768. Tablet and phone use touch emulation at 768×1024 and 390×844. Hover checks run only on desktop.

- `npm run verify -- --project phone` runs one layout.
- `npm run verify -- --grep "stamp"` reruns one behavior.
- `npm run verify:visual` compares five PNGs per layout, including the envelope mid-opening.
- `npm run verify:report` opens the last HTML report. Failures keep a screenshot, trace and video in `test-results/`. Screenshot mismatches include a diff.

Reference images live under `tests/ui/snapshots/<platform>/<project>/`. The initial set uses Windows. Default runs fail on missing or changed images. For a new platform, run `npm run verify:visual -- --update-snapshots=missing` and inspect the new images. For an intentional redesign, review the diff first, then run `npm run verify:visual -- --project desktop --update-snapshots=changed` for the affected layout. Inspect every changed PNG and rerun without update flags.

To use the local Codex skill, ask `$verify-ui` to check the airmail portfolio. The npm commands work independently of the skill.
