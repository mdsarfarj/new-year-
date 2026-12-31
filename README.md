# Something For You 2027

A simple, responsive surprise webpage.

## Personalise
Open `config.js` and edit the headline, intro, note title, letter, signature, photo, and year.

## Add your own photos
Put image files in `assets/photos/`, then set `photo` in `config.js`, for example:
`photo: "assets/photos/your-photo.jpg",`

## Test locally
From this folder, run:
`python -m http.server 8000`
Then open `http://localhost:8000` in your browser. (ES modules are not used; a local server is still recommended.)

## Deploy
Upload this folder to Cloudflare Pages using direct upload. No build command is needed.

## Notes
The default photo is a random placeholder. Replace it with your own image before sharing.
