// ─────────────────────────────────────────────────────────────────────────────
//  brand.config.js — VGL Group (Vaibhav Global Limited)
//
//  Everything brand-specific that the site shows (name, colours, logo, fonts,
//  socials, contact details) comes from here. Section copy lives next door in
//  src/data/*.js, and fonts are loaded in src/app/layout.js.
//
//  Sources: https://www.vaibhavglobal.com/ (home, VGL at a Glance, VGL
//  Philosophy, Contact Us) and the supplied logo files (vgl_logo.eps,
//  vgl_logo_delivering_joy.ai).
// ─────────────────────────────────────────────────────────────────────────────

const config = {
  // ── Identity ───────────────────────────────────────────────────────────────
  name: 'VGL Group', // shown in the nav, footer, titles and generated wordmark
  kitName: 'VGL Group Brand Kit',
  siteUrl: 'https://brand-kit-template-git-main-mailsabaresh.vercel.app/', // your site's URL: used for metadata, sitemap and robots.txt
  homepage: 'https://www.vaibhavglobal.com', // your main website
  description:
    'The VGL Group brand kit: logos, colours, typography, imagery and downloads for Vaibhav Global Limited and its brands, Shop LC, TJC, Ideal World and Mindful Souls. Delivering Joy.',
  version: 'v1.0',
  handle: '@vglgroup', // your social handle (X and LinkedIn)
  contactEmail: 'sabaresh@vglgroup.com',
  // Lines the homepage typewriter cycles through
  taglines: [
    'delivering joy',
    'your purchase feeds...',
    'value leader in jewellery and lifestyle',
    'teamwork · honesty · commitment · passion',
  ],

  // ── Core colours ───────────────────────────────────────────────────────────
  // `accent` is the site's signature colour (links, focus rings, highlights).
  colors: {
    accent: '#F2992A', // VGL Orange (website accent)
    accentInk: '#000000', // text that sits on the accent
    bg: '#01063F', // page background (deep VGL navy)
    charcoal: '#2B2A7C', // website navy
    paper: '#F5F3EE',
    white: '#FFFFFF',
  },

  // ── Logo ───────────────────────────────────────────────────────────────────
  // The logo is pixel art drawn right here: '#' = ink, 'o' = face, '.' = empty.
  // This is a pixel version of the VGL diamond: three facets on top, a V-shaped
  // body below. The full vector logo (diamond, orange and grey swooshes) is in
  // vgl_logo.eps. To use it, replace src/components/ui/Logo.js with an <svg>.
  logo: {
    mark: [
      '.####.#####.####.',
      '#####.#####.#####',
      '######.###.######',
      '#####...#...#####',
      '.#####.....#####.',
      '..#####...#####..',
      '...#####.#####...',
      '....#########....',
      '.....#######.....',
      '......#####......',
      '.......###.......',
      '........#........',
    ],
    // Official colourways. `primary` is the ink on dark backgrounds, `secondary`
    // is the ink on light backgrounds, `face` fills the inside of the mark.
    colors: { primary: '#E69C44', secondary: '#020D82', face: '#FFFFFF' },
    // Backgrounds offered in the logo playground, each with the ink that belongs on it
    backgrounds: [
      { id: 'white', label: 'White', bg: '#FFFFFF', tone: 'secondary' },
      { id: 'paper', label: 'Paper', bg: '#F5F3EE', tone: 'secondary' },
      { id: 'grey', label: 'Grey', bg: '#9F9F9F', tone: 'secondary' },
      { id: 'navy', label: 'Navy', bg: '#020D82', tone: 'primary' },
      { id: 'ink', label: 'Deep navy', bg: '#01063F', tone: 'primary' },
      { id: 'accent', label: 'Orange', bg: '#E69C44', tone: 'secondary' },
    ],
    designer: 'VGL Group',
    year: '2026',
  },

  // ── Typography ─────────────────────────────────────────────────────────────
  // How the typeface is used, shown on /typography and the home tile. The site
  // vaibhavglobal.com is set in Montserrat (400, 500, 700), with Open Sans in a
  // few places. `ff` must match a CSS variable that layout.js loads. The kit
  // ships with Inter loaded, so the live specimens render in Inter until you
  // add a Montserrat .woff2 in src/fonts and point layout.js at it (see README).
  fonts: [
    {
      id: 'headlines',
      name: 'Montserrat Bold',
      role: 'Headlines',
      job: 'Titles, headings and big statements',
      ff: 'var(--font-inter)',
      weights: [[800, 'ExtraBold'], [700, 'Bold'], [600, 'SemiBold']],
      stack: "'Montserrat', system-ui, sans-serif",
      href: 'https://fonts.google.com/specimen/Montserrat',
      variable: true,
    },
    {
      id: 'body',
      name: 'Montserrat Regular',
      role: 'Body & interface',
      job: 'Paragraphs, buttons, labels and everything else people read',
      ff: 'var(--font-inter)',
      weights: [[500, 'Medium'], [400, 'Regular']],
      stack: "'Montserrat', 'Open Sans', system-ui, sans-serif",
      href: 'https://fonts.google.com/specimen/Montserrat',
      sample: 'Delivering joy: deep value, quality products and a meal for a child with every purchase.',
    },
  ],

  // ── Social profiles ────────────────────────────────────────────────────────
  // `featured: true` puts a profile in “Most active” and on the home tile.
  // `color` is the platform's own colour (optional). `cat` must match a category id.
  socialCategories: [
    { id: 'social', label: 'Social' },
    { id: 'brands', label: 'Group brands' },
  ],
  socials: [
    { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/vglgroup', note: 'linkedin.com/company/vglgroup', cat: 'social', color: '#0A66C2', featured: true },
    { id: 'x', label: 'X / Twitter', href: 'https://twitter.com/vglgroup', note: 'twitter.com/vglgroup', cat: 'social', color: '#FFFFFF', featured: true },
    { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/VaibhavGlobalLimited/', note: 'facebook.com/VaibhavGlobalLimited', cat: 'social', color: '#1877F2', featured: true },
    { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/vglindia/', note: 'instagram.com/vglindia', cat: 'social', color: '#E4405F', featured: true },
    { id: 'shoplc', label: 'Shop LC (USA)', href: 'https://www.shoplc.com/', note: 'shoplc.com', cat: 'brands', color: '#E69C44', featured: true },
    { id: 'tjc', label: 'TJC (UK)', href: 'https://www.tjc.co.uk/', note: 'tjc.co.uk', cat: 'brands', color: '#E69C44' },
    { id: 'idealworld', label: 'Ideal World (UK)', href: 'https://www.idealworld.tv/', note: 'idealworld.tv', cat: 'brands', color: '#E69C44' },
    { id: 'shoplcde', label: 'Shop LC (Germany)', href: 'https://www.shoplc.de/', note: 'shoplc.de', cat: 'brands', color: '#E69C44' },
    { id: 'mindfulsouls', label: 'Mindful Souls', href: 'https://mindfulsouls.com/', note: 'mindfulsouls.com', cat: 'brands', color: '#9F9F9F' },
    { id: 'sts', label: 'STS Jewels (USA)', href: 'https://www.stsjewels.com/', note: 'stsjewels.com', cat: 'brands', color: '#2B2A7C' },
  ],

  // ── Section colours ────────────────────────────────────────────────────────
  // Each section in src/data/sections.js picks one of these by name. The colour
  // is the page-header background, and lighter or darker shades of it are used
  // for text and for the home tile titles. Orange (`colors.accent` above) is
  // only used for highlights: active tabs, buttons, links and focus rings.
  themes: {
    home: '#020D82',
    overview: '#020D82',
    logo: '#020D82',
    color: '#020D82',
    type: '#020D82',
    imagery: '#020D82',
    social: '#020D82',
    downloads: '#020D82',
  },
};

export default config;
