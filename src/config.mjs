export default {
  baseUrl: 'https://mihaipopsoi.com',

  // While true, every page shows a "draft" strip and tells search engines not to index it.
  // Set to false on the day the site goes public, then run:  node src/build.mjs
  draft: true,

  languages: [
    { code: 'en', path: '', name: 'English' },
    { code: 'fr', path: 'fr/', name: 'Français' },
    { code: 'ro', path: 'ro/', name: 'Română' },
  ],

  sameAs: ['https://x.com/MihaiPopsoi', 'https://www.instagram.com/mihaipopsoi/'],
};
