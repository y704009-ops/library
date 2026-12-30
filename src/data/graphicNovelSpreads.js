import ishaanLaptopImg from '../assets/novel/panels/ishaan-laptop.jpg';
import ishaanCuriousImg from '../assets/novel/panels/ishaan-curious.jpg';
import ishaanSurprisedImg from '../assets/novel/panels/ishaan-surprised.jpg';
import ishaanScaredImg from '../assets/novel/panels/ishaan-scared.jpg';
import ishaanRelievedImg from '../assets/novel/panels/ishaan-relieved.jpg';
import kabirEyesImg from '../assets/novel/panels/kabir-eyes.jpg';
import kabirCalculatingImg from '../assets/novel/panels/kabir-calculating.jpg';
import kabirIrritatedImg from '../assets/novel/panels/kabir-irritated.jpg';
import kabirBackUpperImg from '../assets/novel/panels/kabir-back-upper.jpg';
import guardianEntryImg from '../assets/novel/panels/guardian-entry.jpg';
import guardianCloseupImg from '../assets/novel/panels/guardian-closeup.jpg';
import guardianGloveImg from '../assets/novel/panels/guardian-glove.jpg';
import arjunCloseupImg from '../assets/novel/panels/arjun-closeup.jpg';
import arjunCuriousImg from '../assets/novel/panels/arjun-curious.jpg';
import arjunConcentratedImg from '../assets/novel/panels/arjun-concentrated.jpg';
import arjunConcernedImg from '../assets/novel/panels/arjun-concerned.jpg';
import arjunDeterminedImg from '../assets/novel/panels/arjun-determined.jpg';
import arjunStudyImg from '../assets/novel/panels/arjun-study.jpg';
import arjunFrontImg from '../assets/novel/panels/arjun-front.jpg';

/**
 * Phase 2 — Cyber Chronicles Graphic Novel Spreads
 * Opening Arc: "The Suspicious Link" split across 2 fixed-width spreads (Pages 1–2 and Pages 3–4).
 * Each panel pairs uncropped character art on one side with clean dialogue/narration in the empty side.
 */
export const GRAPHIC_NOVEL_SPREADS = [
  {
    id: 'gn-suspicious-link-1',
    chapterLabel: 'CHAPTER 01 · OPENING ARC',
    rightLabel: 'THE TRAP SPRINGS',
    title: 'The Suspicious Link',
    leftPageNumber: 1,
    rightPageNumber: 2,
    leftPanels: [
      {
        id: 'p1',
        slot: 'c1',
        image: ishaanLaptopImg,
        alt: 'Ishaan browsing calmly on his laptop at night',
        artSide: 'right',
        objectPosition: 'center 25%',
        accent: 'neutral',
        narration: 'Raat ke 11 baje. Ishaan apne notes download kar raha tha…',
        dialogue: {
          text: 'Bas ek final PDF mil jaaye…',
          tone: 'student',
        },
      },
      {
        id: 'p2',
        slot: 'c2',
        image: ishaanCuriousImg,
        alt: 'Ishaan noticing an unfamiliar link',
        artSide: 'left',
        objectPosition: 'center 20%',
        accent: 'neutral',
        dialogue: {
          text: 'Arre? "Free Exam Pack"? Yeh link unknown lag raha hai…',
          tone: 'student',
        },
        mockUi: {
          kind: 'link',
          label: 'http://free-ex4m-p4ck.xyz/verify',
        },
      },
      {
        id: 'p3',
        slot: 'c3',
        image: ishaanSurprisedImg,
        alt: 'Ishaan clicking the link and looking alarmed',
        artSide: 'right',
        objectPosition: 'center 20%',
        accent: 'villain',
        sfx: { text: 'CLICK!', tone: 'crimson' },
        dialogue: {
          text: 'Wait—screen freeze kyun ho gayi?!',
          tone: 'alert',
        },
      },
    ],
    rightPanels: [
      {
        id: 'p4',
        slot: 'c1',
        accent: 'villain',
        isDataVisual: true,
        narration: 'Ek hi click… aur phishing script chupchaap data scan karne lagi.',
        mockDataRows: [
          { key: 'USER', val: 'ishaan_demo@example.test' },
          { key: 'TOKEN', val: 'EXPOSED · [SIMULATED]' },
          { key: 'STATUS', val: 'UNAUTHORIZED ACCESS' },
        ],
        sfx: { text: 'ALERT!', tone: 'crimson' },
      },
      {
        id: 'p5',
        slot: 'c2',
        image: kabirEyesImg,
        alt: 'The Shadow Hacker watching silently from the dark',
        artSide: 'left',
        objectPosition: 'center 42%',
        accent: 'villain',
        narration: 'Shadows mein koi sab dekh raha tha.',
        dialogue: {
          text: 'Log hamesha shortcut ke peeche bhagte hain…',
          tone: 'villain',
        },
      },
      {
        id: 'p6',
        slot: 'c3',
        image: ishaanScaredImg,
        alt: 'Ishaan realizing his account is locked',
        artSide: 'right',
        objectPosition: 'center center',
        objectFit: 'contain',
        accent: 'villain',
        dialogue: {
          text: 'Mera account! Password change bhi nahi ho raha!',
          tone: 'alert',
        },
      },
    ],
  },
  {
    id: 'gn-suspicious-link-2',
    chapterLabel: 'CHAPTER 01 · PART II',
    rightLabel: 'THE GUARDIAN INTERVENES',
    title: 'The Suspicious Link — Defense',
    leftPageNumber: 3,
    rightPageNumber: 4,
    leftPanels: [
      {
        id: 'p7',
        slot: 'c1',
        image: kabirCalculatingImg,
        alt: 'The Shadow Hacker calculating his next move',
        artSide: 'right',
        objectPosition: 'center 22%',
        accent: 'villain',
        dialogue: {
          text: 'Bas do second aur… credentials mere.',
          tone: 'villain',
        },
      },
      {
        id: 'p8',
        slot: 'c2',
        image: guardianEntryImg,
        alt: 'Dramatic entrance of The Cyber Guardian',
        artSide: 'left',
        objectPosition: 'center 18%',
        objectFit: 'cover',
        accent: 'hero',
        sfx: { text: 'WHOOSH!', tone: 'blue' },
        dialogue: {
          text: 'Ruk ja, Shadow Hacker.',
          tone: 'hero',
        },
      },
      {
        id: 'p9',
        slot: 'c3',
        image: guardianCloseupImg,
        alt: 'The Cyber Guardian masked close-up locking eyes on the threat',
        artSide: 'right',
        objectPosition: 'center 22%',
        accent: 'hero',
        dialogue: {
          text: 'Kisi student ka trust hijack karna power nahi — kamzori hai.',
          tone: 'hero',
        },
      },
    ],
    rightPanels: [
      {
        id: 'p10',
        slot: 'c1',
        image: guardianGloveImg,
        alt: 'The Cyber Guardian gloved hand locking the firewall on the laptop',
        artSide: 'right',
        objectPosition: 'right top',
        objectFit: 'contain',
        accent: 'hero',
        sfx: { text: 'BLOCKED!', tone: 'blue' },
        isShieldOverlay: true,
        hasBlockedScreen: true,
        narration: 'Session isolated · Phishing connection terminated.',
      },
      {
        id: 'p11',
        slot: 'c2',
        image: kabirIrritatedImg,
        alt: 'The Shadow Hacker irritated as his intrusion is blocked',
        artSide: 'left',
        objectPosition: 'center 20%',
        accent: 'villain',
        dialogue: {
          text: 'Phir se wahi firewall… aaj nahi!',
          tone: 'villain',
        },
      },
      {
        id: 'p12',
        slot: 'c3',
        image: kabirBackUpperImg,
        alt: 'The Shadow Hacker withdrawing into darkness while Ishaan recovers safely',
        artSide: 'left',
        objectPosition: 'center top',
        objectFit: 'contain',
        accent: 'hero',
        sfx: { text: 'FADE…', tone: 'neutral' },
        imageInset: ishaanRelievedImg,
        dialogue: {
          text: 'Shukar hai… 2FA aur verified link ki value aaj samajh aayi.',
          tone: 'student',
        },
      },
    ],
    lessonCheckHook: {
      prompt: 'Agar koi unknown link "Free Exam Pack" offer kare, sabse safe step kya hai?',
      ctaLabel: 'Phase 3 · Lesson Check',
      lessonTag: 'PHISHING AWARENESS · 2FA',
      options: [
        'Link par click karke check karna',
        'Ignore karna, official site verify karna aur trusted adult ko batana',
        'Apna password share karna',
      ],
      answer: 1,
      explanation: 'Unknown links aksar phishing traps hote hain. Hamesha official source verify karein.',
    },
  },
  // =========================================================================
  // CHAPTER 2: THE BEGINNING OF A GUARDIAN (Pages 5–10)
  // =========================================================================
  {
    id: 'gn-ch2-origin-1',
    chapterLabel: 'CHAPTER 02 · ORIGIN',
    rightLabel: 'A CURIOUS MIND',
    title: 'The Beginning of a Guardian',
    leftPageNumber: 5,
    rightPageNumber: 6,
    leftPanels: [
      {
        id: 'c2-p1',
        slot: 'c1',
        image: ishaanRelievedImg,
        alt: 'Ishaan looking up with curiosity at his protector',
        artSide: 'left',
        objectPosition: 'center 20%',
        accent: 'neutral',
        narration: 'Present Day — Threat rukne ke baad…',
        dialogue: {
          text: 'Aap kaun ho, bhaiya?',
          tone: 'student',
        },
      },
      {
        id: 'c2-p2',
        slot: 'c2',
        image: guardianCloseupImg,
        alt: 'The Cyber Guardian answering calmly',
        artSide: 'right',
        objectPosition: 'center 22%',
        accent: 'hero',
        dialogue: {
          text: 'Main Cyber Guardian hoon.',
          tone: 'hero',
        },
      },
      {
        id: 'c2-p3',
        slot: 'c3',
        image: arjunFrontImg,
        alt: 'Flashback to Young Arjun Mehta',
        artSide: 'left',
        objectPosition: 'center top',
        objectFit: 'contain',
        accent: 'hero',
        narration: 'Flashback — Kuch saal pehle, ek ordinary teenager: Arjun Mehta.',
        dialogue: {
          text: 'Mujhe computers aur internet ke har corner ko samajhna hai!',
          tone: 'student',
        },
      },
    ],
    rightPanels: [
      {
        id: 'c2-p4',
        slot: 'c1',
        image: arjunStudyImg,
        alt: 'Young Arjun studying technology on his laptop',
        artSide: 'right',
        objectPosition: 'center 22%',
        accent: 'neutral',
        narration: 'Curious, bright, aur hamesha kuch naya seekhne ko ready.',
        dialogue: {
          text: 'Coding aur networks kitne interesting hain!',
          tone: 'student',
        },
      },
      {
        id: 'c2-p5',
        slot: 'c2',
        image: arjunCuriousImg,
        alt: 'Young Arjun exploring unfamiliar websites',
        artSide: 'left',
        objectPosition: 'center 20%',
        accent: 'neutral',
        dialogue: {
          text: 'Yeh naya forum free tools de raha hai… sign up karne mein kya harm hai?',
          tone: 'student',
        },
      },
      {
        id: 'c2-p6',
        slot: 'c3',
        image: arjunConcentratedImg,
        alt: 'Young Arjun entering personal details without realizing privacy risks',
        artSide: 'right',
        objectPosition: 'center 24%',
        accent: 'villain',
        narration: 'Use nahi pata tha ki bina soche personal info share karna kitna risky ho sakta hai.',
        dialogue: {
          text: 'Bas naam, phone aur ghar ka address daal deta hoon…',
          tone: 'alert',
        },
      },
    ],
  },
  {
    id: 'gn-ch2-origin-2',
    chapterLabel: 'CHAPTER 02 · THE TURNING POINT',
    rightLabel: 'THE PROMISE',
    title: 'The Cost of Unawareness',
    leftPageNumber: 7,
    rightPageNumber: 8,
    leftPanels: [
      {
        id: 'c2-p7',
        slot: 'c1',
        accent: 'villain',
        isDataVisual: true,
        narration: 'Unsafe site par share ki gayi personal details galat haathon mein chali gayi.',
        mockDataRows: [
          { key: 'PRIVACY', val: 'PERSONAL INFO EXPOSED' },
          { key: 'TARGET', val: 'FAMILY ACCOUNTS AT RISK' },
          { key: 'IMPACT', val: 'LIFE-CHANGING INCIDENT' },
        ],
        sfx: { text: 'BREACH', tone: 'crimson' },
      },
      {
        id: 'c2-p8',
        slot: 'c2',
        image: arjunConcernedImg,
        alt: 'Young Arjun shocked and heartbroken as his family faces the consequences',
        artSide: 'left',
        objectPosition: 'center 20%',
        accent: 'villain',
        narration: 'Ek galti ne uske poore parivaar ki life hamesha ke liye badal di.',
        dialogue: {
          text: 'Kaash mujhe pehle pata hota ki internet par ek chhoti si galti kitni badi problem ban sakti hai.',
          tone: 'alert',
        },
      },
      {
        id: 'c2-p9',
        slot: 'c3',
        image: arjunDeterminedImg,
        alt: 'Young Arjun making a solemn promise',
        artSide: 'right',
        objectPosition: 'center 22%',
        accent: 'hero',
        dialogue: {
          text: 'Nahi... ab kisi aur ko sirf information ki kami ki wajah se ye sab face nahi karna padega.',
          tone: 'hero',
        },
      },
    ],
    rightPanels: [
      {
        id: 'c2-p10',
        slot: 'c1',
        image: arjunStudyImg,
        alt: 'Arjun dedicating himself to responsible cybersecurity learning',
        artSide: 'left',
        objectPosition: 'center 22%',
        accent: 'hero',
        narration: 'Us din ke baad Arjun ne apni knowledge ko shield banane ka faisla kiya.',
        dialogue: {
          text: 'Privacy, safe browsing, aur suspicious links—har student ko ye sab seekhna hoga.',
          tone: 'hero',
        },
      },
      {
        id: 'c2-p11',
        slot: 'c2',
        image: guardianEntryImg,
        alt: 'The birth of The Cyber Guardian identity',
        artSide: 'right',
        objectPosition: 'center 18%',
        accent: 'hero',
        sfx: { text: 'RISE!', tone: 'blue' },
        narration: 'Saalon ki mehnat ke baad… janam hua Cyber Guardian ka.',
        dialogue: {
          text: 'Protect. Prevent. Defend.',
          tone: 'hero',
        },
      },
      {
        id: 'c2-p12',
        slot: 'c3',
        image: arjunCloseupImg,
        alt: 'Young Arjun resolved to protect others',
        artSide: 'left',
        objectPosition: 'center 20%',
        accent: 'hero',
        dialogue: {
          text: 'Har student ki digital safety meri zimmedari hai.',
          tone: 'hero',
        },
      },
    ],
  },
  {
    id: 'gn-ch2-origin-3',
    chapterLabel: 'CHAPTER 02 · PRESENT DAY',
    rightLabel: 'THE MISSION CONTINUES',
    title: 'A Shared Promise',
    leftPageNumber: 9,
    rightPageNumber: 10,
    leftPanels: [
      {
        id: 'c2-p13',
        slot: 'c1',
        image: guardianCloseupImg,
        alt: 'Present-day Cyber Guardian looking at Ishaan',
        artSide: 'left',
        objectPosition: 'center 22%',
        accent: 'hero',
        narration: 'Present Day — Cyber Guardian ne Ishaan ki taraf dekha.',
        dialogue: {
          text: 'Har kisi ko internet ki duniya samajhne ka mauka milna chahiye... bina apni safety risk kiye.',
          tone: 'hero',
        },
      },
      {
        id: 'c2-p14',
        slot: 'c2',
        image: ishaanRelievedImg,
        alt: 'Ishaan nodding with determination',
        artSide: 'right',
        objectPosition: 'center 20%',
        accent: 'neutral',
        dialogue: {
          text: 'Main bhi ab se zyada careful rahunga.',
          tone: 'student',
        },
      },
      {
        id: 'c2-p15',
        slot: 'c3',
        image: guardianGloveImg,
        alt: 'Cyber Guardian activating his holographic shield',
        artSide: 'left',
        objectPosition: 'right center',
        accent: 'hero',
        narration: 'Safar abhi shuru hua hai…',
        dialogue: {
          text: 'Apni privacy aur curiosity dono ko hamesha safe rakhna.',
          tone: 'hero',
        },
      },
    ],
    rightPanels: [
      {
        id: 'c2-p16',
        slot: 'c1',
        image: guardianEntryImg,
        alt: 'Cyber Guardian standing watch over the digital city',
        artSide: 'right',
        objectPosition: 'center 18%',
        accent: 'hero',
        narration: 'Chapter 2 Complete · Agle chapter mein naye cyber challenges wait kar rahe hain.',
        dialogue: {
          text: 'Stay alert, stay safe.',
          tone: 'hero',
        },
      },
    ],
    lessonCheckHook: {
      prompt: 'Online kisi unknown site par apni personal info (address/phone) share karni chahiye?',
      ctaLabel: 'Lesson Check',
      lessonTag: 'ONLINE PRIVACY · SAFE BROWSING',
      options: [
        'Haan, agar site free tools offer kare',
        'Nahi, personal info hamesha private rakhni chahiye',
        'Sirf raat ko share karni chahiye',
      ],
      answer: 1,
      explanation: 'Personal information (address, phone, passwords) kabhi unknown sites par share na karein.',
    },
  },
];
