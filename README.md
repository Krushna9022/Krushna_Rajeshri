# कृष्णा ♥ राजेश्री — Royal Gold Wedding Invitation

A responsive Marathi wedding invitation website made with HTML, CSS and vanilla JavaScript. Ready for GitHub Pages.

## Preview locally
Open `index.html` in a browser. For best results, use VS Code Live Server.

## Edit wedding details
Open `js/config.js` and change:
- `weddingDate`: local date/time in `YYYY-MM-DDTHH:MM:SS` format, e.g. `2027-02-15T12:35:00`
- `dateText`: date shown on the scroll, e.g. `१५ फेब्रुवारी २०२७`
- `timeText`: auspicious time, e.g. `दुपारी १२:३५ वाजता`
- `venueName`: wedding venue name
- `venueAddress`: full address
- `googleMapsUrl`: paste the Google Maps share link

The countdown begins automatically when `weddingDate` is set.

## Add your photos
Replace the placeholders with your own photos:
- `images/couple.jpg`
- `images/gallery/photo-2.jpg`
- `images/gallery/photo-3.jpg`

Keep the same filenames, or edit the image paths in `index.html`.

## Music
The music button plays a gentle original instrumental-style melody synthesized in the browser. It starts only after the visitor taps the button (browser autoplay restrictions). No copyrighted song is included.

## Publish free with GitHub Pages
1. Create a new GitHub repository, for example `krushna-rajeshri-wedding`.
2. Upload all files and folders from this project to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then click **Save**.
6. Wait for GitHub Pages to publish. Your site URL will look like:
   `https://YOUR-USERNAME.github.io/krushna-rajeshri-wedding/`

Whenever you edit `js/config.js` or replace photos and push the changes, the live invitation updates.

## Notes
- This is a static site: no server, database, or paid hosting is needed.
- Google Fonts requires an internet connection; system fallback fonts are used if unavailable.
- Test the site on mobile before sharing the link.
