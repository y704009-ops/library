/**
 * Complete 15-Page Comic Script Data (Source of Truth: 06_Complete_15_Page_Comic_Script.pdf)
 *
 * Every page preserves the full educational content, panel dialogue, visual direction,
 * and closing line verbatim without inventing replacement content.
 * Page 1 & Page 2 academic/team details remain editable placeholders.
 */

export const COMIC_PAGES = [
  {
    id: 1,
    pageCode: '01',
    chapterTitle: 'THE BEGINNING',
    subtitle: 'A MESSAGE FROM THE FUTURE',
    learningObjective: 'Project introduction',
    visualDirection:
      'Nova stands before a mysterious futuristic library. Glowing digital symbols float in the air; the ancient book is visible behind Nova.',
    visualPanels: [
      {
        panelNumber: 1,
        sceneLabel: 'Futuristic Library Threshold',
        sceneNote: 'Nova stands before glowing digital symbols and the ancient leather book.',
        bubbles: [
          {
            speaker: 'Nova',
            dialogue: 'Every adventure begins with a single step. Mine begins with this book!',
          },
        ],
      },
      {
        panelNumber: 2,
        sceneLabel: 'Incoming Signal Alert',
        sceneNote: 'PIX scans the library air as mysterious cyber signals shimmer.',
        bubbles: [
          {
            speaker: 'PIX',
            dialogue: 'Warning! Unknown digital signals detected!',
          },
        ],
      },
    ],
    factTitle: 'Fact File',
    factContent:
      'Welcome to Cyber Chronicles! The digital world is full of opportunities, adventures and discoveries. But hidden behind every screen are dangers that we cannot always see. Are you ready to explore the world of cybersecurity?',
    closingLine:
      'Your journey into the digital world begins now. [Project introduction and team details: editable placeholder.]',
    sideCharacterName: 'Nova',
    sideCharacterAssetKey: 'page-01-character-nova.png',
    isEditablePlaceholder: true,
    editableIntroDefault: '[Project introduction and team details: editable placeholder.]',
  },
  {
    id: 2,
    pageCode: '02',
    chapterTitle: 'THE DIGITAL ACADEMY',
    subtitle: 'WHERE OUR MISSION BEGINS',
    learningObjective: 'College and academic details',
    visualDirection:
      'A futuristic digital academy with holographic screens, floating books and a giant digital emblem.',
    visualPanels: [
      {
        panelNumber: 1,
        sceneLabel: 'Holographic Academy Hall',
        sceneNote: 'Floating books orbit a giant digital emblem inside the academy.',
        bubbles: [
          {
            speaker: 'Nova',
            dialogue: 'Every great mission needs a team, a purpose and the right knowledge!',
          },
        ],
      },
      {
        panelNumber: 2,
        sceneLabel: 'Mission Briefing Console',
        sceneNote: 'Holographic screens display editable academic and project fields.',
        bubbles: [
          {
            speaker: 'PIX',
            dialogue: 'Academic records loaded. Mission briefing ready!',
          },
        ],
      },
    ],
    factTitle: 'Academic Briefing Fields',
    factContent:
      'Display editable fields: College Name; Department; Subject; Branch; Project Title: Cyber Chronicles – The ShadowByte Incident; Project Team.',
    closingLine:
      'Official college and academic details must be supplied by the student. Do not invent them.',
    sideCharacterName: 'Professor Atlas',
    sideCharacterAssetKey: 'page-02-character-professor-atlas.png',
    isEditablePlaceholder: true,
    hasEditableAcademicForm: true,
  },
  {
    id: 3,
    pageCode: '03',
    chapterTitle: 'THE DIGITAL WORLD',
    subtitle: 'WHAT IS CYBERSECURITY?',
    learningObjective: 'Meaning and importance of cybersecurity',
    visualDirection:
      'Nova enters a digital city; protective shields disappear. ShadowByte appears on a giant screen; Cipher arrives with a glowing shield.',
    visualPanels: [
      {
        panelNumber: 1,
        sceneLabel: 'Inside the Digital City',
        sceneNote: 'Nova and PIX look across glowing towers as protective shields flicker out.',
        bubbles: [
          { speaker: 'Nova', dialogue: 'Wow! This city is completely digital!' },
          { speaker: 'PIX', dialogue: 'Everything here is connected. But not everything is protected!' },
        ],
      },
      {
        panelNumber: 2,
        sceneLabel: 'ShadowByte Broadcast',
        sceneNote: 'ShadowByte looms over the skyline on a giant glitching screen.',
        bubbles: [
          {
            speaker: 'ShadowByte',
            dialogue: 'Why protect your digital world when I can control it?',
          },
        ],
      },
      {
        panelNumber: 3,
        sceneLabel: 'Arrival of Cipher',
        sceneNote: 'Cipher arrives with a glowing cyber shield to defend the city.',
        bubbles: [
          {
            speaker: 'Cipher',
            dialogue:
              'Cybersecurity means protecting our devices, information, accounts and digital systems from online threats.',
          },
          {
            speaker: 'Cipher',
            dialogue: 'Think of cybersecurity as a shield that protects your digital life.',
          },
        ],
      },
    ],
    factTitle: 'Fact File',
    factContent:
      'Cybersecurity helps protect devices, personal information, online accounts and digital communication.',
    closingLine: 'Nova: "Then our first mission is to protect this world!"',
    sideCharacterName: 'Cipher',
    sideCharacterAssetKey: 'page-03-character-cipher.png',
  },
  {
    id: 4,
    pageCode: '04',
    chapterTitle: 'THE SECRET IDENTITY',
    subtitle: 'NEVER REVEAL EVERYTHING',
    learningObjective: 'Personal information and online privacy',
    visualDirection:
      'A digital marketplace filled with profile cards, usernames, photographs and personal information. ShadowByte operates a fake profile collection machine.',
    visualPanels: [
      {
        panelNumber: 1,
        sceneLabel: 'Digital Marketplace Trap',
        sceneNote: 'ShadowByte operates a glowing fake profile collection machine.',
        bubbles: [
          {
            speaker: 'ShadowByte',
            dialogue: 'Give me your full name, home address, school details and phone number!',
          },
          { speaker: 'Nova', dialogue: 'Why would I give you all that?' },
        ],
      },
      {
        panelNumber: 2,
        sceneLabel: 'Privacy Alert Scan',
        sceneNote: 'PIX flags floating profile cards and private photographs.',
        bubbles: [{ speaker: 'PIX', dialogue: 'Warning! Personal information detected!' }],
      },
      {
        panelNumber: 3,
        sceneLabel: 'Guarding Your Identity',
        sceneNote: 'Cipher locks down sensitive details before strangers can see them.',
        bubbles: [
          {
            speaker: 'Cipher',
            dialogue:
              'Personal information can reveal who you are and where you can be found. Never share sensitive details with strangers online.',
          },
          { speaker: 'Nova', dialogue: 'My information belongs to me!' },
        ],
      },
    ],
    factTitle: 'Fact File',
    factContent:
      'Never casually share your home address, phone number, school details, passwords, live location or private photographs.',
    closingLine: 'Think before you share!',
    sideCharacterName: 'Privacy Sentinel',
    sideCharacterAssetKey: 'page-04-character-privacy-sentinel.png',
  },
  {
    id: 5,
    pageCode: '05',
    chapterTitle: 'THE PASSWORD FORTRESS',
    subtitle: 'CRACK THE CODE? NOT TODAY!',
    learningObjective: 'Strong passwords and account protection',
    visualDirection:
      'A giant digital fortress protected by glowing password gates. ShadowByte tries a weak password; Nova creates a long, unique passphrase.',
    visualPanels: [
      {
        panelNumber: 1,
        sceneLabel: 'Weak Key Attempt',
        sceneNote: 'ShadowByte tests an obvious code against the fortress gate.',
        bubbles: [
          { speaker: 'ShadowByte', dialogue: "Let's try something easy... 123456!" },
          { speaker: 'PIX', dialogue: 'That password is too common!' },
        ],
      },
      {
        panelNumber: 2,
        sceneLabel: 'Forging a Passphrase',
        sceneNote: 'Nova builds a long, unique passphrase at the glowing lock terminal.',
        bubbles: [
          {
            speaker: 'Cipher',
            dialogue: 'A strong password makes your accounts harder to access without permission.',
          },
          {
            speaker: 'Nova',
            dialogue: "Long, unique and difficult to guess. That's my password strategy!",
          },
        ],
      },
      {
        panelNumber: 3,
        sceneLabel: 'Double-Gate 2FA Shield',
        sceneNote: 'A second glowing verification gate seals the fortress.',
        bubbles: [
          {
            speaker: 'Cipher',
            dialogue:
              'Use two-factor authentication whenever available. It adds another layer of protection.',
          },
        ],
      },
    ],
    factTitle: 'Fact File',
    factContent:
      'Use unique passwords for different accounts; avoid names and birthdays; never share passwords; use a password manager with appropriate guidance; enable two-factor authentication.',
    closingLine: 'PIX: "Two security gates are better than one!"',
    sideCharacterName: 'Password Knight',
    sideCharacterAssetKey: 'page-05-character-password-knight.png',
  },
  {
    id: 6,
    pageCode: '06',
    chapterTitle: 'THE PHISHING TRAP',
    subtitle: 'TOO GOOD TO BE TRUE!',
    learningObjective: 'Identify phishing messages and suspicious links',
    visualDirection:
      'A digital ocean of glowing messages. ShadowByte appears as a cyber fisherman using fake links as bait.',
    visualPanels: [
      {
        panelNumber: 1,
        sceneLabel: 'Bait in the Message Ocean',
        sceneNote: 'ShadowByte casts a glowing prize-offer link across the digital waves.',
        bubbles: [
          {
            speaker: 'Message',
            dialogue: 'CONGRATULATIONS! YOU WON A FREE GAMING CONSOLE! CLAIM NOW!',
          },
          { speaker: 'Nova', dialogue: 'Really? I won something?' },
        ],
      },
      {
        panelNumber: 2,
        sceneLabel: 'Suspicious Link Detected',
        sceneNote: 'PIX highlights the disguised link and unknown sender address.',
        bubbles: [{ speaker: 'PIX', dialogue: 'Hold on! This message looks suspicious!' }],
      },
      {
        panelNumber: 3,
        sceneLabel: 'Refusing the Bait',
        sceneNote: 'Cipher explains the trick while Nova refuses to click.',
        bubbles: [
          {
            speaker: 'Cipher',
            dialogue:
              'Phishing is a trick used to fool people into revealing information or clicking dangerous links.',
          },
          {
            speaker: 'Nova',
            dialogue: "I'm not clicking something just because it promises a prize!",
          },
        ],
      },
    ],
    factTitle: 'Fact File',
    factContent:
      'Watch for unexpected prizes, urgent warnings, unknown senders, suspicious links and requests for personal information.',
    closingLine: 'Stop. Think. Verify.',
    sideCharacterName: 'Phish Hunter',
    sideCharacterAssetKey: 'page-06-character-phish-hunter.png',
  },
  {
    id: 7,
    pageCode: '07',
    chapterTitle: 'THE OTP MISSION',
    subtitle: 'ONE CODE. ONE BIG RESPONSIBILITY.',
    learningObjective: 'OTP and online payment safety',
    visualDirection:
      'A digital bank vault. ShadowByte disguises himself as a helpful customer-support agent.',
    visualPanels: [
      {
        panelNumber: 1,
        sceneLabel: 'Disguised Support Call',
        sceneNote: 'Inside the digital bank vault, ShadowByte wears a fake support badge.',
        bubbles: [
          {
            speaker: 'ShadowByte',
            dialogue: "Hello! I'm from customer support. Tell me your OTP so I can help you!",
          },
          { speaker: 'Nova', dialogue: 'Should I give it to him?' },
        ],
      },
      {
        panelNumber: 2,
        sceneLabel: 'Vault Alarm Active',
        sceneNote: 'PIX blocks the keypad before any secret digits are shared.',
        bubbles: [
          { speaker: 'PIX', dialogue: 'Absolutely not! OTPs are confidential security codes!' },
        ],
      },
      {
        panelNumber: 3,
        sceneLabel: 'Official Verification Rule',
        sceneNote: 'Cipher secures the vault while Nova chooses official verification.',
        bubbles: [
          {
            speaker: 'Cipher',
            dialogue:
              'Never share an OTP, PIN or payment password with anyone. Genuine support staff should not ask you to reveal these secrets.',
          },
          {
            speaker: 'Nova',
            dialogue:
              "If something feels suspicious, I'll stop and verify through the official app or website!",
          },
        ],
      },
    ],
    factTitle: 'Fact File',
    factContent:
      "Never reveal OTPs; never share UPI PINs; don't approve unknown payment requests; inform a trusted adult if you encounter a suspicious transaction.",
    closingLine: 'PIX: "Your secret code is not a sharing coupon!"',
    sideCharacterName: 'OTP Guardian',
    sideCharacterAssetKey: 'page-07-character-otp-guardian.png',
  },
  {
    id: 8,
    pageCode: '08',
    chapterTitle: 'THE SILENT BATTLE',
    subtitle: 'STOP CYBERBULLYING',
    learningObjective: 'Recognize cyberbullying and respond safely',
    visualDirection:
      'Mia is receiving hurtful comments on a digital social platform. Dark clouds appear around her avatar.',
    visualPanels: [
      {
        panelNumber: 1,
        sceneLabel: 'Storm Over the Feed',
        sceneNote: 'Dark clouds gather around Mia’s avatar on the social platform.',
        bubbles: [
          {
            speaker: 'Mia',
            dialogue: "People keep posting hurtful comments about me. I don't know what to do.",
          },
          { speaker: 'Nova', dialogue: "You don't deserve to be treated that way." },
        ],
      },
      {
        panelNumber: 2,
        sceneLabel: 'Naming Cyberbullying',
        sceneNote: 'Cipher clears the feed and illuminates safe response controls.',
        bubbles: [
          {
            speaker: 'Cipher',
            dialogue:
              'Cyberbullying means using digital platforms to repeatedly harass, threaten, embarrass or hurt someone.',
          },
        ],
      },
      {
        panelNumber: 3,
        sceneLabel: 'Safe Action Plan',
        sceneNote: 'Nova activates block, report, evidence-save, and adult-help tools.',
        bubbles: [
          {
            speaker: 'Nova',
            dialogue:
              'We can block and report the account, preserve evidence safely and tell a trusted adult.',
          },
        ],
      },
    ],
    factTitle: 'Fact File',
    factContent:
      "Don't respond with more harassment; block the account; report the behaviour; save relevant evidence safely; tell a trusted adult.",
    closingLine: 'Mia: "Speaking up makes me stronger!"',
    sideCharacterName: 'Kindness Hero',
    sideCharacterAssetKey: 'page-08-character-kindness-hero.png',
  },
  {
    id: 9,
    pageCode: '09',
    chapterTitle: 'THE PRIVACY SHIELD',
    subtitle: 'WHO CAN SEE YOUR WORLD?',
    learningObjective: 'Social media privacy settings',
    visualDirection:
      'A digital control room with privacy switches, profile settings and audience indicators.',
    visualPanels: [
      {
        panelNumber: 1,
        sceneLabel: 'Wide-Open Console',
        sceneNote: 'Every privacy switch in the control room flashes public.',
        bubbles: [
          { speaker: 'ShadowByte', dialogue: 'Let everyone see everything!' },
          { speaker: 'PIX', dialogue: "That's not a very good idea!" },
        ],
      },
      {
        panelNumber: 2,
        sceneLabel: 'Audience Controls',
        sceneNote: 'Cipher demonstrates how profile visibility indicators work.',
        bubbles: [
          {
            speaker: 'Cipher',
            dialogue:
              'Privacy settings help control who can see your profile, posts and personal information.',
          },
        ],
      },
      {
        panelNumber: 3,
        sceneLabel: 'Smart Settings Locked In',
        sceneNote: 'Nova switches posts and permissions to trusted audiences only.',
        bubbles: [
          {
            speaker: 'Nova',
            dialogue: "I'll review my settings and share only what is appropriate.",
          },
        ],
      },
    ],
    factTitle: 'Fact File',
    factContent:
      "Review account privacy settings; limit who can view posts; be careful with unknown friend requests; check app permissions; ask before sharing someone else's photographs.",
    closingLine: 'PIX: "Privacy is your digital superpower!"',
    sideCharacterName: 'Shield Maiden',
    sideCharacterAssetKey: 'page-09-character-shield-maiden.png',
  },
  {
    id: 10,
    pageCode: '10',
    chapterTitle: 'THE UNKNOWN DOWNLOAD',
    subtitle: 'NOT EVERY FILE IS FRIENDLY',
    learningObjective: 'Safe downloads and application security',
    visualDirection:
      'A mysterious digital app store. One glowing game app hides a monster inside.',
    visualPanels: [
      {
        panelNumber: 1,
        sceneLabel: 'Shady App Storefront',
        sceneNote: 'A glowing game icon pulses inside an unverified storefront.',
        bubbles: [
          {
            speaker: 'ShadowByte',
            dialogue: 'Download this amazing free game from my unknown website!',
          },
          { speaker: 'Nova', dialogue: 'It looks exciting!' },
        ],
      },
      {
        panelNumber: 2,
        sceneLabel: 'Hidden Malware Warning',
        sceneNote: 'PIX X-rays the file and reveals a digital monster lurking inside.',
        bubbles: [{ speaker: 'PIX', dialogue: 'Unknown source detected!' }],
      },
      {
        panelNumber: 3,
        sceneLabel: 'Trusted Source Check',
        sceneNote: 'Cipher and Nova verify official stores and app permissions.',
        bubbles: [
          {
            speaker: 'Cipher',
            dialogue:
              'Some unsafe downloads may contain malware or unwanted software. Only download from trusted official sources.',
          },
          {
            speaker: 'Nova',
            dialogue: "I'll check the app, its permissions and its source before installing!",
          },
        ],
      },
    ],
    factTitle: 'Fact File',
    factContent:
      "Use official app stores or trusted sources; keep software updated; avoid pirated applications; review app permissions; don't open unexpected attachments.",
    closingLine: 'PIX: "Download smart, stay protected!"',
    sideCharacterName: 'App Inspector',
    sideCharacterAssetKey: 'page-10-character-app-inspector.png',
  },
  {
    id: 11,
    pageCode: '11',
    chapterTitle: 'THE PUBLIC WI-FI PUZZLE',
    subtitle: 'STAY ALERT WHEN CONNECTED',
    learningObjective: 'Safe use of public Wi-Fi',
    visualDirection:
      'A futuristic public cyber café with wireless network signals. ShadowByte creates a fake network signal.',
    visualPanels: [
      {
        panelNumber: 1,
        sceneLabel: 'Cyber Café Signals',
        sceneNote: 'Multiple overlapping Wi-Fi arcs appear over the futuristic café.',
        bubbles: [
          { speaker: 'Nova', dialogue: "Free Wi-Fi! Let's connect!" },
          { speaker: 'PIX', dialogue: 'Wait! There are multiple networks with similar names!' },
        ],
      },
      {
        panelNumber: 2,
        sceneLabel: 'Fake Signal Exposed',
        sceneNote: 'ShadowByte’s look-alike hotspot pulses with an unencrypted warning.',
        bubbles: [
          {
            speaker: 'Cipher',
            dialogue:
              'Public Wi-Fi networks may not always be trustworthy. Fake networks and insecure connections can expose your activity.',
          },
        ],
      },
      {
        panelNumber: 3,
        sceneLabel: 'Safe Connection Choice',
        sceneNote: 'Nova confirms the official network name and avoids sensitive actions.',
        bubbles: [
          {
            speaker: 'Nova',
            dialogue:
              "I'll verify the network with the official provider and avoid sensitive transactions on untrusted connections.",
          },
        ],
      },
    ],
    factTitle: 'Fact File',
    factContent:
      'Verify the network name; avoid sensitive transactions on untrusted Wi-Fi; prefer trusted networks; keep device software updated; use HTTPS websites.',
    closingLine: 'PIX: "Free Wi-Fi doesn\'t mean zero risk!"',
    sideCharacterName: 'Network Ranger',
    sideCharacterAssetKey: 'page-11-character-network-ranger.png',
  },
  {
    id: 12,
    pageCode: '12',
    chapterTitle: 'THE DIGITAL FOOTPRINT',
    subtitle: 'YOUR ONLINE SHADOW',
    learningObjective: 'Understand digital footprints',
    visualDirection:
      'Nova walks through a digital mirror world. Posts, comments, likes and photographs create a glowing trail behind Nova.',
    visualPanels: [
      {
        panelNumber: 1,
        sceneLabel: 'The Mirror Trail',
        sceneNote: 'Posts, likes, comments, and photos glow behind Nova like footsteps.',
        bubbles: [
          { speaker: 'Nova', dialogue: 'Why is my digital shadow following me?' },
          {
            speaker: 'Cipher',
            dialogue:
              'Your digital footprint is the trail of information you leave behind when you use the internet.',
          },
        ],
      },
      {
        panelNumber: 2,
        sceneLabel: 'Echoes of Every Post',
        sceneNote: 'ShadowByte watches careless posts remain visible in the mirror grid.',
        bubbles: [{ speaker: 'ShadowByte', dialogue: 'Every careless post leaves a trace!' }],
      },
      {
        panelNumber: 3,
        sceneLabel: 'Mindful Sharing',
        sceneNote: 'Nova pauses before posting across the reflective path.',
        bubbles: [
          {
            speaker: 'Nova',
            dialogue: "Then I'll think carefully before posting or sharing anything.",
          },
        ],
      },
    ],
    factTitle: 'Fact File',
    factContent:
      'A digital footprint can include social media posts, comments, uploaded photographs, online interactions and information collected by websites and apps.',
    closingLine: 'Think before you post. Online actions can have lasting effects.',
    sideCharacterName: 'Echo',
    sideCharacterAssetKey: 'page-12-character-echo.png',
  },
  {
    id: 13,
    pageCode: '13',
    chapterTitle: 'THE TRUTH DETECTOR',
    subtitle: 'CAN YOU TRUST EVERYTHING YOU SEE?',
    learningObjective: 'Fake news, misinformation and online deception',
    visualDirection:
      'A giant digital news screen displays dramatic headlines. ShadowByte manipulates images and spreads false information.',
    visualPanels: [
      {
        panelNumber: 1,
        sceneLabel: 'Viral Headline Screen',
        sceneNote: 'ShadowByte alters images on a giant news display to spark panic.',
        bubbles: [
          { speaker: 'ShadowByte', dialogue: 'BREAKING NEWS! Share this immediately!' },
          { speaker: 'Nova', dialogue: 'Everyone is sharing it. It must be true!' },
        ],
      },
      {
        panelNumber: 2,
        sceneLabel: 'Accuracy Check',
        sceneNote: 'PIX points to mismatched dates and edited pixels on the headline.',
        bubbles: [{ speaker: 'PIX', dialogue: "Popularity doesn't prove accuracy!" }],
      },
      {
        panelNumber: 3,
        sceneLabel: 'Verify Before Sharing',
        sceneNote: 'Cipher and Nova cross-check trusted original sources.',
        bubbles: [
          {
            speaker: 'Cipher',
            dialogue:
              'False information can spread quickly. Always check the source and verify important claims.',
          },
          {
            speaker: 'Nova',
            dialogue: "I'll check reliable sources before believing or sharing this!",
          },
        ],
      },
    ],
    factTitle: 'Fact File',
    factContent:
      'Check the original source; verify the date; look for supporting evidence; compare with reliable sources; be careful with edited images and misleading headlines.',
    closingLine: 'PIX: "Think first. Share later!"',
    sideCharacterName: 'Truth Seeker',
    sideCharacterAssetKey: 'page-13-character-truth-seeker.png',
  },
  {
    id: 14,
    pageCode: '14',
    chapterTitle: 'THE CYBER RESCUE',
    subtitle: 'KNOW WHEN TO ASK FOR HELP',
    learningObjective: 'Reporting suspicious activity and getting help',
    visualDirection:
      'The digital city is in chaos. A young user notices an unknown account accessing their profile. Nova and Cipher arrive to help.',
    visualPanels: [
      {
        panelNumber: 1,
        sceneLabel: 'Account Alert in the City',
        sceneNote: 'A young user spots unauthorized login activity on their profile.',
        bubbles: [
          { speaker: 'User', dialogue: 'Someone is using my account without permission!' },
          { speaker: 'Nova', dialogue: "Don't panic. Let's secure the account and get help." },
        ],
      },
      {
        panelNumber: 2,
        sceneLabel: 'Rapid Recovery Steps',
        sceneNote: 'Cipher guides password reset, recovery checks, and session sign-out.',
        bubbles: [
          {
            speaker: 'Cipher',
            dialogue:
              'Change the password using the official service, secure your recovery options, sign out unknown sessions if available, and report the incident.',
          },
        ],
      },
      {
        panelNumber: 3,
        sceneLabel: 'Trusted Adult Support',
        sceneNote: 'PIX opens the official support and helpline beacon.',
        bubbles: [
          {
            speaker: 'PIX',
            dialogue: "And tell a trusted adult. You don't have to solve everything alone!",
          },
        ],
      },
    ],
    factTitle: 'Fact File',
    factContent:
      'Tell a trusted adult; use official reporting tools; secure affected accounts; contact the relevant service or authority when necessary. India financial cyber-fraud helpline: 1930. Official reporting portal: cybercrime.gov.in. The 1930 helpline is specifically for financial cyber-fraud.',
    closingLine: 'Asking for help is a smart security decision.',
    sideCharacterName: 'Cyber Medic',
    sideCharacterAssetKey: 'page-14-character-cyber-medic.png',
  },
  {
    id: 15,
    pageCode: '15',
    chapterTitle: 'THE FINAL BATTLE',
    subtitle: 'THE REAL CYBER HERO',
    learningObjective: 'Recap all cybersecurity lessons',
    visualDirection:
      'ShadowByte stands in a collapsing digital city. Nova, Cipher, PIX and the team activate a giant shield; the city becomes bright again.',
    visualPanels: [
      {
        panelNumber: 1,
        sceneLabel: 'ShadowByte’s Last Stand',
        sceneNote: 'ShadowByte confronts the heroes as cyber shields lock into place.',
        bubbles: [
          { speaker: 'ShadowByte', dialogue: 'How can you defeat me? I know every trick!' },
          { speaker: 'Nova', dialogue: 'Maybe. But now we know how to recognize your tricks!' },
        ],
      },
      {
        panelNumber: 2,
        sceneLabel: 'United Shield Activation',
        sceneNote: 'Cipher and PIX power up the city-wide cyber defense barrier.',
        bubbles: [
          {
            speaker: 'Cipher',
            dialogue: 'Strong passwords! Privacy! Safe browsing! Awareness!',
          },
          { speaker: 'PIX', dialogue: 'Mission complete! Digital world protected!' },
        ],
      },
      {
        panelNumber: 3,
        sceneLabel: 'A Bright Digital Future',
        sceneNote: 'The digital city shines bright again around Nova and the team.',
        bubbles: [
          {
            speaker: 'Nova',
            dialogue:
              "Being a cyber hero isn't about having superpowers. It's about making smart choices!",
          },
        ],
      },
    ],
    factTitle: 'THE SEVEN GOLDEN RULES',
    factContent:
      'THE SEVEN GOLDEN RULES: 1. Protect personal information. 2. Use strong and unique passwords. 3. Never share OTPs or PINs. 4. Avoid suspicious links and messages. 5. Respect others online. 6. Think before downloading or sharing. 7. Report problems and ask trusted adults for help.',
    closingLine:
      'CONGRATULATIONS, CYBER EXPLORER! You have completed your first mission. The internet is a better place when we all use it responsibly. [END SCREEN: CLOSE BOOK]',
    sideCharacterName: 'Nova (Final Hero Pose)',
    sideCharacterAssetKey: 'page-15-character-nova-final.png',
  },
];
