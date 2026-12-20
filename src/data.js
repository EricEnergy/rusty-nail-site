// All bar facts live here so Eric can update them in one place.
// Source: web listings researched 2026-12-20 — verify before launch.

export const BAR = {
  name: 'The Rusty Nail',
  tagline: 'Bar & Grill — Hermitage, Tennessee',
  address: '4054 Andrew Jackson Way, Hermitage, TN 37076',
  phoneDisplay: '(615) 889-2613',
  phoneHref: 'tel:+16158892613',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=The+Rusty+Nail+Bar+4054+Andrew+Jackson+Way+Hermitage+TN+37076',
  instagramUrl: 'https://www.instagram.com/therustynailtn',
  instagramHandle: '@therustynailtn',
};

export const HOURS = [
  { day: 'Monday – Thursday', time: '2:00 PM – 3:00 AM' },
  { day: 'Friday – Saturday', time: '12:00 PM – 3:00 AM' },
  { day: 'Sunday', time: '11:00 AM – 3:00 AM' },
];

// Karaoke and live bands run throughout the week — the current schedule
// (who's on, which nights) lives on Instagram, so we point there instead
// of printing nights that may go stale. Specials below are subject to change.
export const WEEKLY_LINEUP = [
  { day: 'Sunday', what: 'Half-Priced Drafts' },
  { day: 'Monday', what: 'Trivia Night · Service Industry Night' },
  { day: 'Tuesday', what: 'Poker Night' },
  { day: 'Wednesday', what: 'Half-Priced Hump Day' },
  { day: 'All week', what: 'Karaoke & live bands — see Instagram for who\'s on' },
];

export const OFFERINGS = [
  {
    title: 'Outdoor Tiki Bar',
    text: 'When the weather warms up, the party moves outside. Grab a cold one at the tiki bar and settle in.',
  },
  {
    title: 'Sand Volleyball',
    text: 'A regulation sand court out back, with league play on weekday evenings — sand 4s and 6s. Bump, set, spike, repeat.',
  },
  {
    title: 'Live Music & Karaoke',
    text: 'Karaoke and live bands throughout the week. Check our Instagram (@therustynailtn) for who\'s on — your shower singing career starts here.',
  },
  {
    title: 'Wings & the Rusty Nail Burger',
    text: 'Bar food done right — the wings and the Rusty Nail burger get talked about for a reason.',
  },
  {
    title: 'Big Screens & Pool',
    text: 'Big-screen TVs for the game, pool tables for the bragging rights. Happy hour runs open to 7 PM daily.',
  },
  {
    title: 'Dog Friendly Until 7 PM',
    text: 'Bring your pup by during the day — dogs are welcome at the Nail until 7 PM. Cold drinks for you, good company for them.',
  },
  {
    title: 'Your Neighborhood Bar',
    text: 'Locally owned, 21+, room for about 185 of your closest friends — and a staff that actually learns your name.',
  },
];

// Staff — real names/roles from Eric, 2026-12-20, in his order.
// Photos are placeholders for now (initials avatars). To add a real photo:
// drop the image at public/staff/<firstname-lowercase>.jpg (e.g.
// public/staff/tommy.jpg) and set that person's `photo` to
// 'staff/tommy.jpg'. Blurbs are generic role-based one-liners — edit freely.
export const STAFF = [
  {
    name: 'Tommy',
    role: 'Owner',
    initials: 'T',
    photo: null, // public/staff/tommy.jpg
    blurb: 'The man behind the Nail. Tommy keeps the doors open, the music on, and the regulars coming back.',
  },
  {
    name: 'Anna',
    role: 'Bartender & GM',
    initials: 'A',
    photo: null, // public/staff/anna.jpg
    blurb: 'Runs the show and pours with the best of them. If it\'s happening at the Nail, Anna\'s got a hand in it.',
  },
  {
    name: 'Danny',
    role: 'Bartender',
    initials: 'D',
    photo: null, // public/staff/danny.jpg
    blurb: 'Behind the bar and ready with your usual. Say hi next time you\'re in.',
  },
  {
    name: 'Paige',
    role: 'Bartender',
    initials: 'P',
    photo: null, // public/staff/paige.jpg
    blurb: 'Friendly face, fast pour. Paige will take good care of you at the bar.',
  },
  {
    name: 'Sara',
    role: 'Bartender',
    initials: 'S',
    photo: null, // public/staff/sara.jpg
    blurb: 'One of the crew that makes the Nail feel like home. Grab a seat and say hello.',
  },
  {
    name: 'Lola',
    role: 'Bartender',
    initials: 'L',
    photo: null, // public/staff/lola.jpg
    blurb: 'Behind the bar keeping the good times rolling. Come see Lola for your next round.',
  },
  {
    name: 'Eric',
    role: 'Bartender — Sunday days & Friday nights',
    initials: 'E',
    photo: null, // public/staff/eric.jpg
    blurb:
      'Catch him on slow Sunday afternoons getting to know the regulars, or moving fast through Friday-night chaos. Ask him what he\'s pouring.',
  },
  {
    name: 'Frank',
    role: 'The Cook',
    initials: 'F',
    photo: null, // public/staff/frank.jpg
    blurb: 'The reason the wings and the Rusty Nail burger get talked about. Frank runs the kitchen.',
  },
  {
    name: 'Theo',
    role: 'Bouncer',
    initials: 'T',
    photo: null, // public/staff/theo.jpg
    blurb: 'Keeps the night fun and everybody safe. Theo\'s got the door covered.',
  },
];
