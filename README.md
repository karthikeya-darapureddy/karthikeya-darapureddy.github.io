# For Neyaa, with all my love

A responsive, no-build birthday experience made with HTML, CSS and vanilla JavaScript.

## Run it

Open `index.html` in a modern browser, or use VS Code's Live Server extension for a local preview. No package installation or build step is required. The two display fonts are loaded from Google Fonts; the site falls back to system serif and sans-serif fonts if offline.

## Add your photos

The ten gallery photos are mapped in `PHOTO_ASSETS` near the top of `script.js`: `little_moments.jpg`, `my_fav_kind_of_day.jpeg`, `then_now_always.jpeg`, `the_little_things.jpeg`, `A_day_made.jpeg`, `A_thousand.jpeg`, `Ordinary_magic.jpeg`, `more_lovely.jpeg`, `9.jpeg`, and `10.jpeg`, in that slot order. Keep those filenames in `assets/photos/` or change the corresponding map entries if you rename them. The slideshow and fullscreen viewer use the same photos. For future images, use JPG, JPEG, PNG, or WebP and keep them reasonably compressed for mobile.

Update the captions in the `data-caption` attributes on the `.memory-card` buttons in `index.html` to describe your real memories. The gallery uses the photos you supplied; no relationship dates or events have been inferred from them.

## Add your song

Add music you own or have permission to use as `assets/music/our-song.mp3`, then set the documented `MUSIC_SOURCE` constant near the top of `script.js` to that path. The visible music control will play/pause that local file. Browsers require a user click before audio can start. If no track has been supplied, the site displays a helpful reminder and makes no missing-file request.

## Personalize the story

In `index.html`, edit the four timeline cards. Replace `[Add your date]` and bracketed descriptions with your actual dates and memories. The editable story is intentionally left blank where personal details were not provided. You can also adjust the letter paragraphs and captions in `script.js`.

The bucket-list checks are saved in this browser using local storage. Use the final chapter's replay button to return to the envelope and experience the surprise again.

## Change the surprise PIN

In `script.js`, edit the documented `SECRET_PIN` setting near the top of the file. It must remain exactly four digits.

**Privacy note:** this PIN is a playful client-side entrance, not secure authentication. The PIN and website content are available in the site's source code, so this gate does not protect private photos or information. A truly private PIN gate requires server-side authentication and protected content delivery.
