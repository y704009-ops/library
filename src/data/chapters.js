/**
 * 22-Page Medieval Comic Book Content:
 * - Page 1: Team & Author Introduction (editable placeholders)
 * - Page 2: College & Project Overview (editable placeholders)
 * - Pages 3–22: 20 Cybersecurity Chapters (ages 10–15) with theme-matched character cutouts
 */
export const STORY_PAGES = [
  {
    pageNumber: 1,
    type: 'intro',
    numeral: 'I',
    title: 'The Chronicle Keepers',
    subtitle: 'Introduction of Myself & My Team',
    fields: [
      { label: 'Lead Creator', value: '[Your Name — Lead Developer & Designer]' },
      { label: 'Team Member 2', value: '[Teammate Name — Story & Research]' },
      { label: 'Team Member 3', value: '[Teammate Name — Testing & Content]' },
      { label: 'Our Mission', value: '[Editable: Making cybersecurity fun and clear for ages 10–15.]' },
    ],
    character: { name: 'Oracle', universe: 'DC', color: '#2b5876', initials: 'OR' },
  },
  {
    pageNumber: 2,
    type: 'intro',
    numeral: 'II',
    title: 'Academy & Project',
    subtitle: 'About the College & Cyber Chronicles',
    fields: [
      { label: 'College', value: '[College Name — editable placeholder]' },
      { label: 'Department', value: '[Department of Computer Science — editable]' },
      { label: 'Subject', value: '[Cybersecurity & Digital Literacy — editable]' },
      { label: 'Project', value: 'Cyber Chronicles – The ShadowByte Incident' },
    ],
    character: { name: 'Shuri', universe: 'Marvel', color: '#5b3c88', initials: 'SH' },
  },
  {
    pageNumber: 3,
    numeral: 'III',
    title: 'The Hidden World of the Internet',
    subtitle: 'How messages travel across the digital realm',
    lesson:
      'Every message, video, or game move travels as tiny data packets through cables and wireless towers. Once something is sent online, it can travel much farther than you expect.',
    scenario: 'Maya sends a funny photo in a group chat, and someone she does not know saves it.',
    rememberThis: 'Only post or send things you would feel comfortable seeing on a public bulletin board.',
    character: { name: 'Spider-Man', universe: 'Marvel', color: '#9e2a2b', initials: 'SM' },
  },
  {
    pageNumber: 4,
    numeral: 'IV',
    title: 'The Mystery of Strong Passwords',
    subtitle: 'Forging keys that cannot be guessed',
    lesson:
      'Short passwords like "123456" or your birthday are easy to guess. Strong passphrases mix three or four random words with numbers and symbols.',
    scenario: 'Sam switched from his birthday to "Blue!Tiger*74River" and kept his gaming coins safe.',
    rememberThis: 'Use a unique, long passphrase for each account and never share it.',
    character: { name: 'Batman', universe: 'DC', color: '#2b2d42', initials: 'BM' },
  },
  {
    pageNumber: 5,
    numeral: 'V',
    title: 'The Trap Behind Suspicious Links',
    subtitle: 'Spotting tricks before you click',
    lesson:
      'Phishing messages promise free rewards or warn of urgent account bans to rush you into clicking fake links.',
    scenario: 'Rohan spotted a strange web address on a "free gems" message and asked his sister first.',
    rememberThis: 'Slow down when a message feels urgent or too good to be true.',
    character: { name: 'Loki', universe: 'Marvel', color: '#2d6a4f', initials: 'LK' },
  },
  {
    pageNumber: 6,
    numeral: 'VI',
    title: 'Meeting Strangers Online',
    subtitle: 'Keeping healthy boundaries in games and chats',
    lesson:
      'Online games let you meet players everywhere, but you cannot always tell who is behind a screen name.',
    scenario: 'Priya politely declined when a teammate asked which school she attended.',
    rememberThis: 'Never share your real name, school, address, or phone number online.',
    character: { name: 'Naruto', universe: 'Anime', color: '#d97706', initials: 'NR' },
  },
  {
    pageNumber: 7,
    numeral: 'VII',
    title: 'Protecting Your Digital Identity',
    subtitle: 'Guarding your personal footprint',
    lesson:
      'Your digital identity is made of your profiles, posts, and comments. Privacy settings keep them limited to people you trust.',
    scenario: 'Aarav switched his public profile to Friends Only so strangers could not view his posts.',
    rememberThis: 'Review your privacy settings regularly.',
    character: { name: 'Iron Man', universe: 'Marvel', color: '#9b2226', initials: 'IM' },
  },
  {
    pageNumber: 8,
    numeral: 'VIII',
    title: 'The Secret of Safe Social Media',
    subtitle: 'Sharing wisely and respecting others',
    lesson:
      'Before posting a photo, check the background for street signs, school uniforms, or friends who did not agree to be shared.',
    scenario: 'Nadia cropped out her street sign before posting a picture of her new bicycle.',
    rememberThis: 'Check photo backgrounds and ask friends before sharing their pictures.',
    character: { name: 'Marin', universe: 'Anime', color: '#b56576', initials: 'MK' },
  },
  {
    pageNumber: 9,
    numeral: 'IX',
    title: 'Cyberbullying: The Invisible Enemy',
    subtitle: 'Standing strong and speaking up',
    lesson:
      'Cyberbullying uses messages or posts to hurt or exclude others. It is never your fault, and you do not have to handle it alone.',
    scenario: 'Kabir saved a screenshot of unkind comments, blocked the account, and told his teacher.',
    rememberThis: 'Do not reply to mean messages—save evidence, block, and tell a trusted adult.',
    character: { name: 'Deku', universe: 'Anime', color: '#2b9348', initials: 'DK' },
  },
  {
    pageNumber: 10,
    numeral: 'X',
    title: 'Two-Factor Authentication',
    subtitle: 'Adding a second magical seal',
    lesson:
      'Two-factor authentication (2FA) requires both your password and a one-time code, stopping intruders even if they learn your password.',
    scenario: 'Leo’s account stayed safe because a stranger did not have the 6-digit code on his parent’s phone.',
    rememberThis: 'Turn on 2FA on every important account.',
    character: { name: 'Dr. Strange', universe: 'Marvel', color: '#7f1d1d', initials: 'DS' },
  },
  {
    pageNumber: 11,
    numeral: 'XI',
    title: 'Public Wi-Fi & Hidden Listeners',
    subtitle: 'Staying careful on open networks',
    lesson:
      'Free Wi-Fi at cafes or malls can let others peek at unencrypted traffic. Avoid logging into sensitive accounts on public Wi-Fi.',
    scenario: 'Meera waited until she got home to log into her school portal instead of using mall Wi-Fi.',
    rememberThis: 'Save private logins for trusted home or mobile networks.',
    character: { name: 'Gojo', universe: 'Anime', color: '#3b82f6', initials: 'GS' },
  },
  {
    pageNumber: 12,
    numeral: 'XII',
    title: 'Safe App Downloads',
    subtitle: 'Checking permissions before installing',
    lesson:
      'Only download apps from official stores, and check why a simple flashlight or game would ask for your contacts or location.',
    scenario: 'Zara’s brother almost installed a fake game mod; Zara showed him the official app store.',
    rememberThis: 'Use official app stores and question unnecessary permissions.',
    character: { name: 'Jin-Woo', universe: 'Manhwa', color: '#4c1d95', initials: 'JW' },
  },
  {
    pageNumber: 13,
    numeral: 'XIII',
    title: 'Gaming Scams & Fake Rewards',
    subtitle: 'Protecting your in-game items',
    lesson:
      'Scammers offer "free skins" or item trades that ask for your login. Real game companies never ask for your password.',
    scenario: 'Arjun ignored a player offering double coins in exchange for his account password.',
    rememberThis: 'Never trade your password for in-game rewards.',
    character: { name: 'The Flash', universe: 'DC', color: '#b91c1c', initials: 'FL' },
  },
  {
    pageNumber: 14,
    numeral: 'XIV',
    title: 'Updates & Security Patches',
    subtitle: 'Keeping your digital armor strong',
    lesson:
      'Software updates fix hidden security holes that attackers look for. Installing updates keeps your phone and computer protected.',
    scenario: 'When a tablet update popped up, Tara installed it right away instead of clicking "Later" for weeks.',
    rememberThis: 'Keep your devices and apps updated.',
    character: { name: 'Cyborg', universe: 'DC', color: '#475569', initials: 'CY' },
  },
  {
    pageNumber: 15,
    numeral: 'XV',
    title: 'Backing Up Important Work',
    subtitle: 'Preserving your projects and memories',
    lesson:
      'Accidents and device crashes happen. Keeping a backup copy of school projects and photos prevents losing your hard work.',
    scenario: 'Dev saved his science presentation to both his laptop and a trusted cloud folder.',
    rememberThis: 'Always keep a backup copy of important files.',
    character: { name: 'Robin', universe: 'DC', color: '#dc2626', initials: 'RB' },
  },
  {
    pageNumber: 16,
    numeral: 'XVI',
    title: 'Spotting Fake News & Deepfakes',
    subtitle: 'Checking facts like a detective',
    lesson:
      'Not every dramatic video or headline online is true. Check who posted it and verify with trusted sources before sharing.',
    scenario: 'Ananya checked two reliable news sites before believing a wild rumor on social media.',
    rememberThis: 'Verify surprising stories before you share them.',
    character: { name: 'Conan', universe: 'Anime', color: '#1d4ed8', initials: 'CE' },
  },
  {
    pageNumber: 17,
    numeral: 'XVII',
    title: 'Respecting Digital Creators',
    subtitle: 'Honesty, credit, and copyright',
    lesson:
      'Artists, writers, and coders work hard on their creations. Always give credit and avoid pirated downloads.',
    scenario: 'Riya credited the illustrator when she used a free-to-share icon in her school poster.',
    rememberThis: 'Respect other people’s creative work online.',
    character: { name: 'Tanjiro', universe: 'Anime', color: '#0f766e', initials: 'TJ' },
  },
  {
    pageNumber: 18,
    numeral: 'XVIII',
    title: 'Healthy Screen Balance',
    subtitle: 'Resting your eyes and mind',
    lesson:
      'Taking breaks from screens helps you sleep better, focus in class, and enjoy hobbies offline.',
    scenario: 'Karan set a 45-minute timer for gaming so he still had time for football.',
    rememberThis: 'Balance online fun with offline rest and play.',
    character: { name: 'Goku', universe: 'Anime', color: '#ea580c', initials: 'GK' },
  },
  {
    pageNumber: 19,
    numeral: 'XIX',
    title: 'Smart Home & Device Safety',
    subtitle: 'Securing speakers, cameras, and tablets',
    lesson:
      'Smart speakers and cameras connect to your home Wi-Fi. Change default passwords and mute microphones when not needed.',
    scenario: 'Maya’s family set a strong router password so neighbors could not join their home network.',
    rememberThis: 'Every connected device needs a strong password.',
    character: { name: 'Arthur', universe: 'Manhwa', color: '#0369a1', initials: 'AR' },
  },
  {
    pageNumber: 20,
    numeral: 'XX',
    title: 'Asking Trusted Adults for Help',
    subtitle: 'You never have to solve it alone',
    lesson:
      'If something online makes you uncomfortable, scared, or confused, telling a parent or teacher is the smartest move.',
    scenario: 'When a pop-up claimed his computer was infected, Neil called his dad instead of clicking.',
    rememberThis: 'Tell a trusted adult whenever something online feels wrong.',
    character: { name: 'All Might', universe: 'Anime', color: '#ca8a04', initials: 'AM' },
  },
  {
    pageNumber: 21,
    numeral: 'XXI',
    title: 'Digital Kindness & Empathy',
    subtitle: 'Making the internet a better place',
    lesson:
      'Behind every username is a real person with feelings. Encouraging others online builds a safer community.',
    scenario: 'Sana left a supportive comment on a classmate’s first coding project.',
    rememberThis: 'Speak online with the same kindness you use in person.',
    character: { name: 'Wonder Woman', universe: 'DC', color: '#b45309', initials: 'WW' },
  },
  {
    pageNumber: 22,
    numeral: 'XXII',
    title: 'Becoming a Cyber Guardian',
    subtitle: 'Your oath to stay alert and help others',
    lesson:
      'A Cyber Guardian thinks before clicking, guards personal info, updates devices, and helps younger friends stay safe.',
    scenario: 'You have completed all 22 pages of Cyber Chronicles and earned your Guardian seal!',
    rememberThis: 'Online safety is a superpower you practice every day.',
    character: { name: 'Capt. America', universe: 'Marvel', color: '#1e40af', initials: 'CA' },
  },
];

export const STORY_CHAPTERS = STORY_PAGES;
