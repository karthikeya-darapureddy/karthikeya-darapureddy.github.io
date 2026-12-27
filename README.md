# For Neyaa, with all my love

A responsive, no-build birthday experience made with HTML, CSS and vanilla JavaScript.

## Run it

Open `index.html` in a modern browser, or use VS Code's Live Server extension for a local preview. No package installation or build step is required. The two display fonts are loaded from Google Fonts; the site falls back to system serif and sans-serif fonts if offline.

## Add your photos

Put your own photos in `assets/photos/`. Then add each supplied file to the documented `PHOTO_ASSETS` map near the top of `script.js`, matching a slot key such as `'memory-01': 'assets/photos/memory-01.jpg'`. Supported formats include `.jpg`, `.jpeg`, `.png` and `.webp`. Empty slots intentionally show artwork without requesting missing files. The slideshow uses the same photos. Keep images reasonably compressed for mobile loading.

Update the captions in the `data-caption` attributes on the `.memory-card` buttons in `index.html` to describe your real memories. No personal photos or relationship events are included by default.

## Add your song

Add music you own or have permission to use as `assets/music/our-song.mp3`, then set the documented `MUSIC_SOURCE` constant near the top of `script.js` to that path. The visible music control will play/pause that local file. Browsers require a user click before audio can start. If no track has been supplied, the site displays a helpful reminder and makes no missing-file request.

## Personalize the story

In `index.html`, edit the four timeline cards. Replace `[Add your date]` and bracketed descriptions with your actual dates and memories. The editable story is intentionally left blank where personal details were not provided. You can also adjust the letter paragraphs and captions in `script.js`.

The bucket-list checks are saved in this browser using local storage. Use the final chapter's replay button to return to the envelope and experience the surprise again.

## Change the surprise PIN

In `script.js`, edit the documented `SECRET_PIN` setting near the top of the file. It must remain exactly four digits.

**Privacy note:** this PIN is a playful client-side entrance, not secure authentication. The PIN and website content are available in the site's source code, so this gate does not protect private photos or information. A truly private PIN gate requires server-side authentication and protected content delivery.
