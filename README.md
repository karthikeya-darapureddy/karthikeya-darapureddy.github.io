# For Neyaa, with all my love

A responsive, no-build birthday experience made with HTML, CSS and vanilla JavaScript.

## Run it

Open `index.html` in a modern browser, or use VS Code's Live Server extension for a local preview. No package installation or build step is required. The two display fonts are loaded from Google Fonts; the site falls back to system serif and sans-serif fonts if offline.

## Add your photos

The ten gallery photos are mapped in `PHOTO_ASSETS` near the top of `script.js`: `little_moments.jpg`, `my_fav_kind_of_day.jpeg`, `then_now_always.jpeg`, `the_little_things.jpeg`, `A_day_made.jpeg`, `A_thousand.jpeg`, `Ordinary_magic.jpeg`, `more_lovely.jpeg`, `9.jpeg`, and `10.jpeg`, in that slot order. Keep those filenames in `assets/photos/` or change the corresponding map entries if you rename them. The fullscreen viewer uses the same gallery photos. For future images, use JPG, JPEG, PNG, or WebP and keep them reasonably compressed for mobile.

Update the captions in the `data-caption` attributes on the `.memory-card` buttons in `index.html` to describe your real memories. The gallery uses the photos you supplied; no relationship dates or events have been inferred from them.

## Add your song

The supplied local track is `assets/music/our-song (3).mp3` and is connected to the visible play/pause control using `MUSIC_SOURCE` near the top of `script.js`. Browsers require a user click before audio can start. If you replace the track, update `MUSIC_SOURCE` to the new local path.

## Personalize the story

The four personal story cards and the full birthday letter are in `index.html` and can be edited there. The photo gallery remains interactive, with its fullscreen viewer.

The bucket-list checks are saved in this browser using local storage. Use the final chapter's replay button to return to the envelope and experience the surprise again.

## Change the surprise PIN

In `script.js`, edit the documented `SECRET_PIN` setting near the top of the file. It must remain exactly four digits.

**Privacy note:** this PIN is a playful client-side entrance, not secure authentication. The PIN and website content are available in the site's source code, so this gate does not protect private photos or information. A truly private PIN gate requires server-side authentication and protected content delivery.
