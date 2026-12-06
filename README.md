# STRIDE — Training journal

A mobile-first, dependency-free progressive web app (PWA). No backend, account, tracking SDK, or API keys. All paths are relative for GitHub Pages project sites.

## Deploy
1. Create a GitHub repository, e.g. `stride`.
2. Upload all files and folders in this ZIP directly into the repository root (including `assets/` and `.nojekyll`). Do not upload just the ZIP.
3. In repository Settings → Pages, choose Deploy from a branch, `main`, `/(root)`, then Save. Open the Pages URL when GitHub finishes deployment.
4. Open the URL in Safari on iPhone → Share → Add to Home Screen → enable Open as Web App if shown → Add.

## Local development
Run `python -m http.server 8000` in this folder and visit `http://localhost:8000`. HTTPS or localhost is required for service workers; opening index.html directly will not enable offline caching. First visit online, then allow the service worker to finish installing.

## Data and edits
- `data.js`: exercise library, cues and Monday-first weekly schedule.
- `assets/`: original schematic exercise illustrations and app icons.
- `app.js`: navigation, exercise selection, dated notes and JSON export. Data stays in localStorage on the device; backups are manual, and installed app storage may differ from Safari.
- `style.css`: responsive design.
- `manifest.webmanifest`, `sw.js`: install and offline support. When changing assets or code, bump the cache version in `sw.js` and add new assets to its precache list.

## Schedule and safety
Monday push, Tuesday light pull technique, Wednesday legs/core, Thursday rest, Friday upper body, Saturday optional easy movement, Sunday rest. Based on the supplied screenshots, adapted to avoid forcing high training volume; optional movements are alternatives. The illustrations are simplified, not professional form videos. Use supervised, comfortable movement, and seek assessment for ongoing pain. The nutrition tab provides general fueling guidance rather than goal-weight macros. No personal measurements are embedded in the public site.

References: [GitHub Pages setup](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site), [Apple Safari home-screen web apps](https://support.apple.com/guide/iphone/bookmark-a-website-iph42ab2f3a7/ios), [AAP resistance training guidance](https://www.healthychildren.org/english/healthy-living/sports/pages/strength-training.aspx).

## Version 2
All 18 source exercises are included, with barbell row, barbell squat, Romanian deadlift and cable crunch visible as reference-only movements on the corresponding days. 29 original schematic exercise illustrations including easy cycling and elliptical. Optional manual steps/cardio journal, no targets or automatic Apple Health access. Weekly meal suggestions include vegetarian (no eggs, meat or fish) Thursday and Saturday, and omit soy ingredients as a precaution. Check labels for allergens. Replacing files in an existing deployment preserves journal storage when the same origin is used; back up before updating. The cache version is bumped to v2.

## Version 3: shadow boxing voice coach
Swimming is removed from new movement choices. Shadow boxing is available as optional, non-contact movement. The new Coach tab offers two optional one-minute audio tracks (easy familiar boxing rhythm and footwork/recovery), captions synced to audio, play, pause and reset. Audio is bundled as local MP3 files with synthesized narration; no microphone, network speech service or account required. Audio is not looped or automatically logged, and leaving the coach or hiding the app pauses/stops playback. If you have pain or cannot comfortably perform a movement, skip it; no sparring, impact, weighted punches or forceful twisting. Thursday and Sunday remain rest days. Existing local journal entries, including old movement labels, are preserved. Cache bumped to v3 and audio byte-range requests supported for Safari. Actual iPhone audio and offline playback require device verification.

## Version 4: pelvic and back mobility
Dedicated Mobility tab with seven optional references (four new original diagrams, three existing movements). Wednesday and Saturday link to the new tab as an alternative to additional exercise; rest days are unchanged. No diagnosis, posture target, or prescribed rehab dosage is included. Persistent hip/back pain, grinding, or walking difficulty warrants clinician assessment. The cache version is v4; journal storage key remains unchanged. External clinical references need internet; diagrams and guidance are bundled.
