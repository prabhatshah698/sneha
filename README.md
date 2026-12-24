# Christmas Surprise 🎄

## Run it
Needs Node.js 20 or newer.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # creates out/ (upload this folder to any static host)

## Personalise
Everything is in `config/site.ts`: names, letter, photos, captions, gifts, wishes,
ornament notes, secret message, music and final message.
Photos go in `public/photos/`, music in `public/music/`.

## Your own song
- **For your friend to hear it:** put the MP3 in `public/music/` and set `musicUrl: "/music/song.mp3"`.
  In the single-file version, put `song.mp3` in the same folder as `index.html` and set `"musicUrl": "song.mp3"`.
- **Just for this visit:** tap **Song** on the page and pick a file from the device.

## Structure
    app/          layout (SEO metadata), page, loading state, styles and animations
    components/   Opening, Story (hero, letter, gallery), Fun (gifts, cozy corner,
                  wishes, finale), Magic (game, scratch card, lanterns), Art (SVG), Effects (snow, confetti)
    config/       site.ts
    lib/          music.ts

## Experience flow
Gift box, greeting, letter, memories, three gifts, catch game, cozy corner,
scratch card, wish jar, sky lanterns, bouquet, final surprise.

## Notes
- Animations use CSS keyframes and canvas, so Framer Motion, GSAP and Lucide are not needed.
- Fonts load from Google Fonts.
