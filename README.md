# Animated Wedding Invitation

A responsive Muslim wedding invitation website made with plain HTML, CSS and JavaScript. The opening screen has a Bismillah heading, an ornate scalloped TAP TO ENTER seal, and green botanical fabric curtains that slide apart when tapped to reveal the bride and groom's names and wedding date. A Continue button leads into the invitation. It is designed to publish directly with **GitHub Pages**.

## Preview locally
1. Download and extract this folder.
2. Open `index.html` in a browser. For the best local preview, use VS Code with the Live Server extension.

## Personalize the invitation
Open `script.js` and edit the `wedding` object at the top:

- `partnerOne`, `partnerTwo`: couple's names
- `date`: wedding date and time in `YYYY-MM-DDTHH:MM:SS` format (local time)
- `displayDate`, `time`: text shown on the invitation
- `venue`, `address`, `mapUrl`: venue details and Google Maps link

You can also edit the event names, dates and descriptions directly in `index.html` inside the `Wedding itinerary` section.

## Add background music (optional)
1. Add a legally usable MP3 file named `music.mp3` to this folder.
2. In `index.html`, find the commented `<audio>` element and remove the HTML comment markers around it.
3. The Music button will then play/pause the track. Browsers generally require a visitor to tap before audio can start.

## Publish free with GitHub Pages
1. Sign in to GitHub and create a new **Public** repository, for example `wedding-invitation`.
2. Upload `index.html`, `style.css`, `script.js` and this README (plus `music.mp3` if you added one).
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then click **Save**.
6. Wait for GitHub Pages to publish. Your site URL will look like:
   `https://YOUR-USERNAME.github.io/wedding-invitation/`

## Notes
- This is a front-end static website; no server or database is required.
- The countdown uses the date/time in the visitor's browser timezone. Set the date/time carefully.
- The sample names, dates, events and venue are placeholders. Replace them before sharing.
- The visual design is an original recreation inspired by the screenshots, not a copy of the original creator's website or assets.
