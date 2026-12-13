/**
 * Asset Manifest
 *
 * Follows naming conventions from 04_Architecture_and_UI_Technical_Spec.pdf.
 * Library background uses the approved circular fantasy library reference artwork;
 * character cutouts for Pages 01–15 remain represented by unique SVG compositions
 * and labelled placeholders until final raster cutouts are supplied.
 */

export const ASSET_MANIFEST = {
  library: {
    desktopBackground: {
      key: 'library-rotunda.jpg',
      status: 'approved-reference-asset',
      description: 'Grand circular ancient library with continuous curved shelves and single long foreground study table.',
    },
  },
  book: {
    shelfTomeTexture: {
      key: 'book-shelf-leather.jpg',
      status: 'approved-reference-texture',
      description: 'Ancient gold-tooled leather texture for the shelf tome.',
    },
    frontCover: {
      key: 'book-cover-front.jpg',
      status: 'approved-reference-texture',
      description: 'Weathered dark-brown leather cover texture with antique gold crest, burnt edges, and clasp.',
    },
    backCover: {
      key: 'book-cover-back.jpg',
      status: 'approved-reference-texture',
      description: 'Antique gold-tooled dark leather back cover revealed after Page 15 Close Book.',
    },
    magneticLock: {
      key: 'book-lock.webp',
      status: 'designed-interactive-antique',
      description: 'Interactive antique brass-and-leather magnetic clasp.',
    },
  },
  characters: {
    'page-01': {
      key: 'page-01-character-nova.png',
      characterName: 'Nova',
      topic: 'Project introduction',
      status: 'placeholder-svg',
    },
    'page-02': {
      key: 'page-02-character-professor-atlas.png',
      characterName: 'Professor Atlas',
      topic: 'College and academic details',
      status: 'placeholder-svg',
    },
    'page-03': {
      key: 'page-03-character-cipher.png',
      characterName: 'Cipher',
      topic: 'Meaning and importance of cybersecurity',
      status: 'placeholder-svg',
    },
    'page-04': {
      key: 'page-04-character-privacy-sentinel.png',
      characterName: 'Privacy Sentinel',
      topic: 'Personal information and online privacy',
      status: 'placeholder-svg',
    },
    'page-05': {
      key: 'page-05-character-password-knight.png',
      characterName: 'Password Knight',
      topic: 'Strong passwords and account protection',
      status: 'placeholder-svg',
    },
    'page-06': {
      key: 'page-06-character-phish-hunter.png',
      characterName: 'Phish Hunter',
      topic: 'Identify phishing messages and suspicious links',
      status: 'placeholder-svg',
    },
    'page-07': {
      key: 'page-07-character-otp-guardian.png',
      characterName: 'OTP Guardian',
      topic: 'OTP and online payment safety',
      status: 'placeholder-svg',
    },
    'page-08': {
      key: 'page-08-character-kindness-hero.png',
      characterName: 'Kindness Hero',
      topic: 'Recognize cyberbullying and respond safely',
      status: 'placeholder-svg',
    },
    'page-09': {
      key: 'page-09-character-shield-maiden.png',
      characterName: 'Shield Maiden',
      topic: 'Social media privacy settings',
      status: 'placeholder-svg',
    },
    'page-10': {
      key: 'page-10-character-app-inspector.png',
      characterName: 'App Inspector',
      topic: 'Safe downloads and application security',
      status: 'placeholder-svg',
    },
    'page-11': {
      key: 'page-11-character-network-ranger.png',
      characterName: 'Network Ranger',
      topic: 'Safe use of public Wi-Fi',
      status: 'placeholder-svg',
    },
    'page-12': {
      key: 'page-12-character-echo.png',
      characterName: 'Echo',
      topic: 'Understand digital footprints',
      status: 'placeholder-svg',
    },
    'page-13': {
      key: 'page-13-character-truth-seeker.png',
      characterName: 'Truth Seeker',
      topic: 'Fake news, misinformation and online deception',
      status: 'placeholder-svg',
    },
    'page-14': {
      key: 'page-14-character-cyber-medic.png',
      characterName: 'Cyber Medic',
      topic: 'Reporting suspicious activity and getting help',
      status: 'placeholder-svg',
    },
    'page-15': {
      key: 'page-15-character-nova-final.png',
      characterName: 'Nova (Final Hero Pose)',
      topic: 'Recap all cybersecurity lessons',
      status: 'placeholder-svg',
    },
  },
  sounds: {
    pageTurn: {
      key: 'page-turn-optional.mp3',
      status: 'muted-by-default-web-audio-optional',
      description: 'Sound is strictly OFF by default; no autoplay.',
    },
  },
};
