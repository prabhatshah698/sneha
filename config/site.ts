// ✏️ EDIT THIS FILE to personalise everything.
export type Photo = { src: string; caption: string };

const defaults = {
  friendName: "Sneha",
  myName: "Prabhat",
  subtitle: "To someone who deserves a little extra happiness. ❤️",
  greeting:
    "Just a little reminder that you're special and deserve all the happiness in the world. ❤️",
  // {friend} is replaced with friendName
  letter: `Hey {Sneha},

Merry Christmas! 🎄❤️

I just wanted to make this Christmas a little more special for you with a small message from my side.

Sometimes, we don't realize how much someone's presence can brighten our days. You're one of those people who make ordinary moments feel a little more special, and I'm genuinely glad about this.

As this Christmas arrives, I wish you endless happiness, peaceful days, beautiful memories, and success in everything you dream of achieving. May all the good things you've been hoping for slowly find their way to you.

And whenever life gets difficult, I hope you never forget how strong, precious, and capable you are. Keep smiling, keep growing, and never lose that beautiful spark that makes you uniquely you.

One little reminder before you go: You deserve happiness, kindness, genuine people, and all the beautiful things life has to offer. ❤️

I hope this little Christmas corner brings a smile to your face. I may not have a big gift for you, but I hope these words make your day a little warmer.

Merry Christmas Sneha 🎅🎄

Stay happy, stay blessed, and keep shining!
`,
  // Put images in public/photos and set src to "/photos/name.jpg".
  // An empty src shows an illustrated card.
  photos: [
    { src: "", caption: "The day we couldn't stop laughing" },
    { src: "", caption: "Snacks first, plans later" },
    { src: "", caption: "That random 2 a.m. conversation" },
    { src: "", caption: "Proof that we can look decent" },
    { src: "", caption: "Our next adventure goes here" },
    { src: "", caption: "Many more of these, please" },
  ] as Photo[],
  gifts: {
    friendship:
      "You're the kind of friend who makes a boring Tuesday feel like a story worth telling. I'm really glad you're mine.",
    wishes: [
      "May your mornings be slow and your chai be perfect.",
      "May every plan you're nervous about work out beautifully.",
      "May you laugh until your stomach hurts.",
      "May the new year be very kind to you.",
    ],
    surprise:
      "Surprise! This coupon is good for one treat, on me, whenever you want it. No expiry date. Screenshot it as proof. 🍰",
  },
  wishes: [
    "You deserve every good thing that's on its way to you.",
    "May the new year bring you brave days and soft evenings.",
    "If kindness were snow, you'd be a blizzard. ❄️",
    "Wishing you peace that stays long after the lights come down.",
    "Thank you for being the person I can be completely silly with.",
    "Whatever you're hoping for, I'm hoping for it too. ✨",
    "The world is nicer with you in it. Please keep being in it.",
  ],
  secret:
    "You found the secret star! ⭐ Here's the secret: I'd pick you as my friend all over again.",
  ornaments: [
    "You give great advice (even when you ignore your own).",
    "Your laugh is contagious.",
    "You remember the little things.",
    "You show up when it matters.",
    "You make people feel welcome.",
    "You're braver than you think.",
  ],
  // Leave empty to play the built-in "Jingle Bells" chime,
  // or use e.g. "/music/song.mp3" (file in public/music).
  musicUrl: "/music/christmas.mp3",
  // The little messenger (a file in public/) and what he says when tapped.
  mascot: "/mascot.png",
  mascotLines: [
    "These roses are for you! 🌹",
    "Psst… someone really cares about you.",
    "I practised this smile all December.",
    "Merry Christmas! Now go open your gifts 🎁",
    "You look like you deserve a hug. 🤗",
  ],
  bouquet: {
    title: "A Little Bouquet, Just for You 🌹",
    button: "Offer the flowers 💐",
    message: "I couldn't send you real flowers through the screen, so I made sure these would never fade.",
    him: "/him.png",
    her: "/her.png",
  },
  gameReward: "Champion gift catcher! 🏆 Your prize: one big hug, redeemable any time.",
  scratchMessage: `Santa asked me what I wanted for Christmas… I told him something that makes me smile. He said, ‘I’m not kidnapping anyone.’ 😂🎄`,
  finalMessage:
    "I made this little world for someone who makes my world a little brighter.",
  finalSignOff: "Merry Christmas & Keep Smiling! 🎄",
};

export type SiteConfig = typeof defaults;

// The single-file version overrides values through window.CHRISTMAS_CONFIG.
export const site: SiteConfig = {
  ...defaults,
  ...((globalThis as { CHRISTMAS_CONFIG?: Partial<SiteConfig> }).CHRISTMAS_CONFIG ?? {}),
};
