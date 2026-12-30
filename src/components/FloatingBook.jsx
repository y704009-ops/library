import { useEffect, useMemo, useRef, useState } from 'react';
import { GraphicNovelSpread } from './GraphicNovelSpread';
import { GRAPHIC_NOVEL_SPREADS } from '../data/graphicNovelSpreads';
import gojoImg from '../assets/characters/gojo.jpg';
import allmightImg from '../assets/characters/allmight.jpg';
import narutoImg from '../assets/characters/naruto.jpg';
import spidermanImg from '../assets/characters/spiderman.jpg';
import doctorStrangeImg from '../assets/characters/doctor-strange.jpg';
import ironmanImg from '../assets/characters/ironman.jpg';
import {
  BookOpen,
  BookX,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pin,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { FEATURED_BOOK } from '../data/bookMetadata';
import { BOOK_SPREADS } from '../data/chapters';
import { BookCover } from './BookCover';

function OrnateCornerFiligree() {
  return (
    <div className="spread-ornate-border" aria-hidden="true">
      <svg className="ornate-corner ornate-corner--tl" viewBox="0 0 48 48">
        <path d="M2 44 V10 Q2 2 10 2 H44 M6 28 Q10 10 28 6 M12 18 Q16 12 22 12" fill="none" stroke="#9e6d24" strokeWidth="2" />
        <circle cx="9" cy="9" r="2.6" fill="#c99c43" />
        <circle cx="19" cy="9" r="1.4" fill="#9e6d24" />
        <circle cx="9" cy="19" r="1.4" fill="#9e6d24" />
      </svg>
      <svg className="ornate-corner ornate-corner--tr" viewBox="0 0 48 48">
        <path d="M46 44 V10 Q46 2 38 2 H4 M42 28 Q38 10 20 6 M36 18 Q32 12 26 12" fill="none" stroke="#9e6d24" strokeWidth="2" />
        <circle cx="39" cy="9" r="2.6" fill="#c99c43" />
        <circle cx="29" cy="9" r="1.4" fill="#9e6d24" />
        <circle cx="39" cy="19" r="1.4" fill="#9e6d24" />
      </svg>
      <svg className="ornate-corner ornate-corner--bl" viewBox="0 0 48 48">
        <path d="M2 4 V38 Q2 46 10 46 H44 M6 20 Q10 38 28 42 M12 30 Q16 36 22 36" fill="none" stroke="#9e6d24" strokeWidth="2" />
        <circle cx="9" cy="39" r="2.6" fill="#c99c43" />
        <circle cx="19" cy="39" r="1.4" fill="#9e6d24" />
        <circle cx="9" cy="29" r="1.4" fill="#9e6d24" />
      </svg>
      <svg className="ornate-corner ornate-corner--br" viewBox="0 0 48 48">
        <path d="M46 4 V38 Q46 46 38 46 H4 M42 20 Q38 38 20 42 M36 30 Q32 36 26 36" fill="none" stroke="#9e6d24" strokeWidth="2" />
        <circle cx="39" cy="39" r="2.6" fill="#c99c43" />
        <circle cx="29" cy="39" r="1.4" fill="#9e6d24" />
        <circle cx="39" cy="29" r="1.4" fill="#9e6d24" />
      </svg>
    </div>
  );
}

const GUARDIAN_QUIZ = [
  {
    q: 'Which password is the strongest?',
    options: ['password123', 'Blue!Tiger*74River', 'yourbirthday'],
    answer: 1,
  },
  {
    q: 'A stranger offers free game coins via a link. You should:',
    options: ['Click it fast', 'Enter your password', 'Ignore & tell an adult'],
    answer: 2,
  },
  {
    q: 'What does Two-Factor Authentication (2FA) add?',
    options: ['A second verification seal', 'Faster Wi-Fi', 'Public profile'],
    answer: 0,
  },
  {
    q: 'Before posting a photo online, always check:',
    options: ['If it has private clues', 'Nothing at all', 'Only the filter'],
    answer: 0,
  },
  {
    q: 'If someone is bullied in a group chat, the best step is:',
    options: ['Join in', 'Save proof & tell a trusted adult', 'Delete your device'],
    answer: 1,
  },
];

function playPaperRustle() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const bufferSize = ctx.sampleRate * 0.14;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35)) * 0.18;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1800;
    noise.connect(filter);
    filter.connect(ctx.destination);
    noise.start();
    setTimeout(() => ctx.close(), 220);
  } catch {
    // Ignore audio errors when blocked by browser autoplay policy
  }
}

const QUIZ_BANK_GENERAL = [
  { q: 'Which password is the strongest?', options: ['password123', 'Blue!Tiger*74River', 'yourbirthday'], answer: 1 },
  { q: 'A stranger offers free game coins via a link. You should:', options: ['Click it fast', 'Enter your password', 'Ignore & tell an adult'], answer: 2 },
  { q: 'What does Two-Factor Authentication (2FA) add?', options: ['A second verification seal', 'Faster Wi-Fi', 'Public profile'], answer: 0 },
  { q: 'Before posting a photo online, always check:', options: ['If it has private clues', 'Nothing at all', 'Only the filter'], answer: 0 },
  { q: 'If someone is bullied in a group chat, the best step is:', options: ['Join in', 'Save proof & tell a trusted adult', 'Delete your device'], answer: 1 },
  { q: 'An urgent email says your account will close in 1 hour:', options: ['Click immediately', 'Verify on the real site or ask an adult', 'Reply with your password'], answer: 1 },
  { q: 'Which link looks like a phishing trick?', options: ['school-portal.edu', 'paypa1-secure-login.xyz', 'library.org'], answer: 1 },
  { q: 'Should you reuse the same password on every site?', options: ['Yes, it is easier', 'No, use unique passwords', 'Only for games'], answer: 1 },
  { q: 'Once a photo or message is posted online:', options: ['It can be saved or shared forever', 'It disappears instantly', 'Only you can see it'], answer: 0 },
  { q: 'If a stranger online asks to meet in person:', options: ['Go alone', 'Say no & tell a trusted adult', 'Keep it secret'], answer: 1 },
];

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildShuffledQuiz(bookTitle = '') {
  const t = bookTitle.toLowerCase();
  let extra = [];
  if (t.includes('phish') || t.includes('decept') || t.includes('loki')) {
    extra = [
      { q: 'A sender asks for your 2FA code to "fix" an error:', options: ['Send the code', 'Never share 2FA codes', 'Post it in chat'], answer: 1 },
      { q: 'Before opening an attachment from an unknown sender:', options: ['Open it anyway', 'Delete or ask a trusted adult', 'Forward to friends'], answer: 1 },
    ];
  } else if (t.includes('password') || t.includes('vault') || t.includes('lock')) {
    extra = [
      { q: 'Where should you keep your passwords?', options: ['Written on a public desk', 'In a trusted password manager/with a parent', 'In a group chat'], answer: 1 },
      { q: 'If a friend asks for your game password:', options: ['Share it', 'Keep it private', 'Post it'], answer: 1 },
    ];
  }
  const pool = [...extra, ...QUIZ_BANK_GENERAL];
  return shuffleArray(pool)
    .slice(0, 5)
    .map((item) => {
      const indexed = item.options.map((text, idx) => ({ text, isCorrect: idx === item.answer }));
      const shuffledOpts = shuffleArray(indexed);
      return {
        q: item.q,
        options: shuffledOpts.map((o) => o.text),
        answer: shuffledOpts.findIndex((o) => o.isCorrect),
      };
    });
}

function getGuardianRank(bookTitle = '', score = 0) {
  const t = bookTitle.toLowerCase();
  const tier = score === 5 ? 'Grand ' : score >= 4 ? 'High ' : '';
  if (t.includes('phish') || t.includes('decept') || t.includes('loki')) {
    return `${tier}Sentinel of Illusion & Phishing`;
  }
  if (t.includes('password') || t.includes('vault') || t.includes('lock')) {
    return `${tier}Keeper of the Iron Vault`;
  }
  if (t.includes('privacy') || t.includes('identity') || t.includes('shadow')) {
    return `${tier}Warden of Digital Identity`;
  }
  return `${tier}Guardian of ${bookTitle || 'Cyber Chronicles'}`;
}

const RETRY_MENTORS = [
  { name: 'Gojo Satoru', image: gojoImg, line: '“Limitless potential! Review the clues and try again!”' },
  { name: 'All Might', image: allmightImg, line: '“I am here! A true hero never gives up—try again!”' },
  { name: 'Naruto Uzumaki', image: narutoImg, line: '“Believe it! Review the scrolls and ace the next trial!”' },
  { name: 'Spider-Man', image: spidermanImg, line: '“Even heroes miss a swing—check the pages and retry!”' },
  { name: 'Doctor Strange', image: doctorStrangeImg, line: '“Turn back time, review the wisdom, and cast again!”' },
  { name: 'Iron Man', image: ironmanImg, line: '“Upgrade your armor—scan the pages and run it back!”' },
];

const CHARACTER_SIGNATURES = [
  'Gojo',
  'Spider-Man',
  'Batman',
  'Shuri',
  'Iron Man',
  'Naruto',
  'Loki',
  'Doctor Strange',
  'Captain America',
  'All Might',
  'Tanjiro',
  'Goku',
  'Jinwoo',
  'Conan',
  'Deku',
];

function downloadGuardianCertificate({ readerName, guardianSigner, bookTitle, rank, score, total }) {
  const canvas = document.createElement('canvas');
  canvas.width = 960;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Aged parchment background
  const grad = ctx.createRadialGradient(480, 300, 40, 480, 320, 540);
  grad.addColorStop(0, '#fbf0d4');
  grad.addColorStop(0.75, '#ead098');
  grad.addColorStop(1, '#d2ad64');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 960, 640);

  // Double gold filigree border
  ctx.strokeStyle = '#9e6d24';
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, 912, 592);
  ctx.strokeStyle = '#c89a42';
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, 888, 568);

  // Crimson banner
  ctx.fillStyle = '#7c1414';
  ctx.fillRect(310, 68, 340, 32);
  ctx.strokeStyle = '#d4a24c';
  ctx.lineWidth = 2;
  ctx.strokeRect(310, 68, 340, 32);
  ctx.fillStyle = '#f7e4b6';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('ROYAL CYBER ARCHIVE DECREE', 480, 89);

  // Title & Rank
  ctx.fillStyle = '#3a1f08';
  ctx.font = 'bold 44px Georgia, serif';
  ctx.fillText('Guardian Decree', 480, 160);
  ctx.fillStyle = '#7a4e16';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText(rank.toUpperCase(), 480, 194);

  // Body
  ctx.fillStyle = '#3b2310';
  ctx.font = '20px Georgia, serif';
  ctx.fillText(`Be it known that the reader of "${bookTitle}"`, 480, 258);
  ctx.fillText('has proven extraordinary wisdom, vigilance, and mastery in the digital realm.', 480, 290);

  // Score banner
  ctx.fillStyle = 'rgba(212, 162, 76, 0.3)';
  ctx.fillRect(330, 332, 300, 44);
  ctx.strokeStyle = '#9e6d24';
  ctx.strokeRect(330, 332, 300, 44);
  ctx.fillStyle = '#3a1f08';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText(`FINAL SCORE: ${score} / ${total}`, 480, 361);

  // Signatures
  ctx.fillStyle = '#3b2310';
  ctx.font = 'italic 26px Georgia, serif';
  ctx.fillText(readerName.trim() || 'Archivist', 260, 468);
  ctx.fillText(guardianSigner, 700, 468);
  ctx.strokeStyle = '#6a4218';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(150, 480);
  ctx.lineTo(370, 480);
  ctx.moveTo(590, 480);
  ctx.lineTo(810, 480);
  ctx.stroke();

  ctx.fillStyle = '#6a4218';
  ctx.font = '14px Georgia, serif';
  ctx.fillText('Reader Signature', 260, 502);
  ctx.fillText('Grand Guardian', 700, 502);

  // Gold wax seal
  ctx.fillStyle = '#c89432';
  ctx.beginPath();
  ctx.arc(845, 545, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#5a380a';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#4a2709';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText('✦', 845, 554);

  const link = document.createElement('a');
  link.download = 'guardian-decree.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function GuardianQuiz({ bookTitle, onReturnToShelf }) {
  const [questions, setQuestions] = useState(() => buildShuffledQuiz(bookTitle));
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [attemptIndex, setAttemptIndex] = useState(0);
  const [readerName, setReaderName] = useState('Archivist');
  const [guardianSigner, setGuardianSigner] = useState(
    () => CHARACTER_SIGNATURES[Math.floor(Math.random() * CHARACTER_SIGNATURES.length)]
  );

  const answeredCount = Object.keys(answers).length;
  const score = questions.reduce(
    (acc, item, idx) => (answers[idx] === item.answer ? acc + 1 : acc),
    0
  );
  const passed = score >= 3;

  const handleRetry = () => {
    setQuestions(buildShuffledQuiz(bookTitle));
    setAnswers({});
    setSubmitted(false);
    setAttemptIndex((prev) => prev + 1);
    setGuardianSigner(
      CHARACTER_SIGNATURES[Math.floor(Math.random() * CHARACTER_SIGNATURES.length)]
    );
  };

  if (submitted && passed) {
    return (
      <div className="guardian-decree-cert" onClick={(e) => e.stopPropagation()}>
        <svg className="guardian-decree-filigree" viewBox="0 0 360 360" preserveAspectRatio="none" aria-hidden="true">
          <rect x="8" y="8" width="344" height="344" rx="4" fill="none" stroke="#9e6d24" strokeWidth="1.6" />
          <rect x="14" y="14" width="332" height="332" rx="3" fill="none" stroke="#c89a42" strokeWidth="0.9" strokeDasharray="4 3" />
          <path d="M8 34 Q8 8 34 8 M326 8 Q352 8 352 34 M8 326 Q8 352 34 352 M326 352 Q352 352 352 326" fill="none" stroke="#8c5f20" strokeWidth="2.2" />
        </svg>

        <div className="guardian-decree-crest" aria-hidden="true">
          <svg viewBox="0 0 120 44" className="guardian-decree-wings">
            <path d="M52 22 Q32 8 8 14 Q24 22 46 26 Z" fill="#d4a24c" stroke="#7a4e16" strokeWidth="1" />
            <path d="M68 22 Q88 8 112 14 Q96 22 74 26 Z" fill="#d4a24c" stroke="#7a4e16" strokeWidth="1" />
            <path d="M60 6 L72 12 V22 C72 30 66 36 60 39 C54 36 48 30 48 22 V12 Z" fill="#8b1e1e" stroke="#e6c16e" strokeWidth="1.6" />
            <circle cx="60" cy="21" r="4" fill="#f5d88e" />
          </svg>
          <div className="guardian-decree-banner">ROYAL CYBER ARCHIVE DECREE</div>
        </div>

        <h4 className="guardian-decree-title">Guardian Decree</h4>
        <p className="guardian-decree-eyebrow">
          {getGuardianRank(bookTitle, score)}
        </p>

        <p className="guardian-decree-body">
          Be it known that the reader of <strong>{bookTitle}</strong> has proven extraordinary wisdom, vigilance, and mastery in the digital realm.
        </p>

        <div className="guardian-decree-laurel">
          <span aria-hidden="true">❦</span>
          <span>
            FINAL SCORE: <strong>{score} / {questions.length}</strong>
          </span>
          <span aria-hidden="true">❦</span>
        </div>

        <div className="guardian-decree-signatures">
          <div className="guardian-sig-col">
            <input
              type="text"
              className="guardian-sig-input"
              value={readerName}
              onChange={(e) => setReaderName(e.target.value)}
              placeholder="Your Name"
              aria-label="Reader signature name"
            />
            <span className="guardian-sig-label">Reader Signature</span>
          </div>
          <div className="guardian-sig-col">
            <span className="guardian-sig-script">{guardianSigner}</span>
            <span className="guardian-sig-label">Grand Guardian</span>
          </div>
        </div>

        <div className="guardian-decree-wax-seal" aria-hidden="true">
          <div className="wax-seal-ribbons" />
          <div className="wax-seal-disc">✦</div>
        </div>

        <div className="grand-seal-actions">
          <button
            type="button"
            className="guardian-quiz-reset"
            onClick={() =>
              downloadGuardianCertificate({
                readerName,
                guardianSigner,
                bookTitle,
                rank: getGuardianRank(bookTitle, score),
                score,
                total: questions.length,
              })
            }
          >
            Download Certificate
          </button>
          <button type="button" className="guardian-quiz-reset" onClick={handleRetry}>
            Retake Trial
          </button>
          <button type="button" className="grand-seal-return-btn" onClick={onReturnToShelf}>
            Return to Shelf
          </button>
        </div>
      </div>
    );
  }

  if (submitted && !passed) {
    const mentor = RETRY_MENTORS[attemptIndex % RETRY_MENTORS.length];
    return (
      <div className="guardian-quiz-outcome guardian-quiz-outcome--fail" onClick={(e) => e.stopPropagation()}>
        <div className="guardian-fail-stage">
          <div className="guardian-retry-bubble guardian-fail-msg--left">
            “Almost there, Guardian!”
          </div>
          <img src={mentor.image} alt={mentor.name} className="guardian-retry-avatar guardian-retry-avatar--large" />
          <div className="guardian-retry-bubble guardian-fail-msg--right">
            {mentor.line}
          </div>
        </div>
        <div className="guardian-fail-footer">
          <p className="grand-seal-score">
            Final Score: <strong>{score} / {questions.length}</strong> (Need 3+ to pass)
          </p>
          <button type="button" className="grand-seal-return-btn" onClick={handleRetry}>
            Retry Trial
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="guardian-quiz">
      {questions.map((item, qIdx) => (
        <div key={item.q} className="guardian-quiz-item">
          <p className="guardian-quiz-q">
            {qIdx + 1}. {item.q}
          </p>
          <div className="guardian-quiz-options">
            {item.options.map((opt, oIdx) => {
              const isSelected = answers[qIdx] === oIdx;
              const cls = isSelected
                ? 'guardian-quiz-opt guardian-quiz-opt--selected'
                : 'guardian-quiz-opt';
              return (
                <button
                  key={opt}
                  type="button"
                  className={cls}
                  onClick={(e) => {
                    e.stopPropagation();
                    setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }));
                  }}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      {answeredCount === questions.length ? (
        <div className="guardian-quiz-submit-row" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="grand-seal-return-btn"
            onClick={() => setSubmitted(true)}
          >
            View Score
          </button>
        </div>
      ) : null}
    </div>
  );
}

function Page1Ornaments() {
  return (
    <svg
      className="intro-manuscript-ornaments intro-manuscript-ornaments--p1"
      viewBox="0 0 400 540"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="p1Halo" cx="50%" cy="54%" r="36%">
          <stop offset="0%" stopColor="#40a876" stopOpacity="0.22" />
          <stop offset="55%" stopColor="#b88839" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#b88839" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Subtle circular energy halo behind emblem */}
      <circle cx="200" cy="295" r="130" fill="url(#p1Halo)" />
      {/* Double-line antique gold manuscript border */}
      <rect x="10" y="10" width="380" height="520" rx="6" fill="none" stroke="#8c5f20" strokeWidth="1.4" opacity="0.65" />
      <rect x="16" y="16" width="368" height="508" rx="4" fill="none" stroke="#b88839" strokeWidth="0.8" strokeDasharray="5 3" opacity="0.5" />
      {/* Four Victorian golden corner filigree overlays */}
      <path d="M10 48 Q10 10 48 10 M16 38 Q16 16 38 16 M22 28 Q28 22 36 22" fill="none" stroke="#9e6d24" strokeWidth="2" opacity="0.9" />
      <path d="M352 10 Q390 10 390 48 M362 16 Q384 16 384 38 M364 22 Q372 22 378 28" fill="none" stroke="#9e6d24" strokeWidth="2" opacity="0.9" />
      <path d="M10 492 Q10 530 48 530 M16 502 Q16 524 38 524 M22 512 Q28 518 36 518" fill="none" stroke="#9e6d24" strokeWidth="2" opacity="0.9" />
      <path d="M352 530 Q390 530 390 492 M362 524 Q384 524 384 502 M364 518 Q372 518 378 512" fill="none" stroke="#9e6d24" strokeWidth="2" opacity="0.9" />
      {/* Top-center Chronicle Keepers crest */}
      <path d="M172 10 L200 2 L228 10 L200 18 Z" fill="none" stroke="#9e6d24" strokeWidth="1.4" opacity="0.85" />
      <circle cx="200" cy="10" r="2.5" fill="#9e6d24" opacity="0.9" />
      {/* Glowing golden particles around emblem */}
      <circle cx="92" cy="235" r="2.6" fill="#d4a24c" opacity="0.85" />
      <circle cx="308" cy="245" r="2.2" fill="#d4a24c" opacity="0.8" />
      <circle cx="84" cy="340" r="2" fill="#d4a24c" opacity="0.75" />
      <circle cx="316" cy="348" r="2.6" fill="#d4a24c" opacity="0.85" />
      <circle cx="135" cy="192" r="1.8" fill="#e5be6b" opacity="0.8" />
      <circle cx="268" cy="196" r="1.8" fill="#e5be6b" opacity="0.8" />
      {/* Transparent ornamental brackets around bottom quote area */}
      <path d="M26 458 H48 M26 458 V474 M374 458 H352 M374 458 V474" fill="none" stroke="#9e6d24" strokeWidth="1.4" opacity="0.7" />
      <path d="M26 516 H48 M26 516 V500 M374 516 H352 M374 516 V500" fill="none" stroke="#9e6d24" strokeWidth="1.4" opacity="0.7" />
    </svg>
  );
}

function Page2Ornaments() {
  return (
    <svg
      className="intro-manuscript-ornaments intro-manuscript-ornaments--p2"
      viewBox="0 0 400 540"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {/* Double-line antique gold manuscript border */}
      <rect x="10" y="10" width="380" height="520" rx="6" fill="none" stroke="#8c5f20" strokeWidth="1.4" opacity="0.65" />
      <rect x="16" y="16" width="368" height="508" rx="4" fill="none" stroke="#b88839" strokeWidth="0.8" strokeDasharray="5 3" opacity="0.5" />
      {/* Four Victorian golden corner filigree overlays */}
      <path d="M10 48 Q10 10 48 10 M16 38 Q16 16 38 16 M22 28 Q28 22 36 22" fill="none" stroke="#9e6d24" strokeWidth="2" opacity="0.9" />
      <path d="M352 10 Q390 10 390 48 M362 16 Q384 16 384 38 M364 22 Q372 22 378 28" fill="none" stroke="#9e6d24" strokeWidth="2" opacity="0.9" />
      <path d="M10 492 Q10 530 48 530 M16 502 Q16 524 38 524 M22 512 Q28 518 36 518" fill="none" stroke="#9e6d24" strokeWidth="2" opacity="0.9" />
      <path d="M352 530 Q390 530 390 492 M362 524 Q384 524 384 502 M364 518 Q372 518 378 512" fill="none" stroke="#9e6d24" strokeWidth="2" opacity="0.9" />
      {/* Top-center diamond ornament */}
      <path d="M172 10 L200 2 L228 10 L200 18 Z" fill="none" stroke="#9e6d24" strokeWidth="1.4" opacity="0.85" />
      {/* Subtle cybersecurity-themed watermark (shield + keyhole) */}
      <g opacity="0.14" stroke="#7a4e16" fill="none" strokeWidth="1.6">
        <path d="M312 118 L346 132 V164 C346 188 330 206 312 214 C294 206 278 188 278 164 V132 Z" />
        <circle cx="312" cy="158" r="8" />
        <path d="M309 165 L307 182 H317 L315 165" />
      </g>
      {/* Decorative horizontal SVG divider between sections */}
      <g opacity="0.65" stroke="#8c5f20" fill="none" strokeWidth="1.1">
        <line x1="36" y1="224" x2="180" y2="224" />
        <path d="M192 224 L200 218 L208 224 L200 230 Z" fill="#9e6d24" opacity="0.7" />
        <line x1="220" y1="224" x2="364" y2="224" />
      </g>
    </svg>
  );
}

function SpreadLeftPage({ spread, canTurnPrev, onTurnPrev }) {
  const { left } = spread;
  const isIntroTeam = spread.id === 'intro-team';
  const objPos = left.composition?.objectPosition || 'center 18%';
  const isLightBg = left.composition?.blendMode === 'multiply';

  return (
    <article
      className={`spread-page spread-page--left manhwa-page${
        canTurnPrev ? ' spread-page--clickable' : ''
      }`}
      onClick={canTurnPrev ? onTurnPrev : undefined}
      title={canTurnPrev ? 'Click left page for previous spread' : undefined}
    >
      <OrnateCornerFiligree />

      <div className="manhwa-header-strip">
        <span className="manhwa-issue-tag">{left.eyebrow}</span>
        <span className="manhwa-page-num">PAGE {left.pageNumber}</span>
      </div>

      <h3 className="manhwa-title">{left.title}</h3>

      {/* PANEL 1: Dramatic Full-Bleed Manhwa Hero Panel */}
      <div className="manhwa-panel manhwa-panel--hero">
        <div
          className={`manhwa-hero-media${isLightBg ? ' manhwa-hero-media--light' : ''}`}
        >
          <img
            src={left.image}
            alt={left.characterName}
            className="manhwa-hero-img"
            style={{
              objectPosition: objPos,
              objectFit: isIntroTeam ? 'contain' : 'cover',
            }}
          />
          <div className="manhwa-speed-lines" aria-hidden="true" />
        </div>

        {/* Subtitle top narration tag (placed opposite the speech bubble) */}
        {left.subtitle ? (
          <div
            className={`manhwa-narration-tag manhwa-narration-tag--top${
              left.composition?.tailSide === 'bottom-right' ? ' manhwa-narration-tag--right' : ''
            }`}
          >
            {left.subtitle}
          </div>
        ) : null}

        {/* Bold Manhwa Oval Speech Bubble overlapping panel edge */}
        {left.speech ? (
          <div
            className="manhwa-oval-bubble"
            data-tail={left.composition?.tailSide || 'bottom-left'}
          >
            <span className="manhwa-oval-text">{left.speech}</span>
            {left.speechSecondary ? (
              <span className="manhwa-oval-secondary">{left.speechSecondary}</span>
            ) : null}
          </div>
        ) : null}

        {/* Bottom Rectangular Caption Box */}
        <div className="manhwa-caption-box">
          {left.quote}
        </div>
      </div>
    </article>
  );
}

function SpreadRightPage({ spread, canTurnNext, onTurnNext, bookTitle, onReturnToShelf }) {
  const { right, left } = spread;
  const objPos = left?.composition?.objectPosition || 'center 18%';
  const isLightBg = left?.composition?.blendMode === 'multiply';

  return (
    <article
      className={`spread-page spread-page--right manhwa-page${
        canTurnNext ? ' spread-page--clickable' : ''
      }`}
      onClick={canTurnNext ? onTurnNext : undefined}
      title={canTurnNext ? 'Click right page for next spread' : undefined}
    >
      <OrnateCornerFiligree />

      <div className="manhwa-header-strip">
        <span className="manhwa-issue-tag">
          {spread.isQuiz ? 'FINAL TRIAL' : 'STORY PANELS'}
        </span>
        <span className="manhwa-page-num">PAGE {right.pageNumber}</span>
      </div>

      {spread.isQuiz ? (
        <GuardianQuiz
          bookTitle={bookTitle}
          onReturnToShelf={onReturnToShelf}
        />
      ) : (
        <div className="manhwa-panel-stack">
          {/* PANEL 2: SETUP */}
          <div className="manhwa-panel manhwa-panel--setup">
            <div className="manhwa-setup-copy">
              <span className="manhwa-panel-badge manhwa-panel-badge--gold">
                <BookOpen size={11} aria-hidden="true" />
                <span>{right.whatTitle}</span>
              </span>
              <p className="manhwa-panel-text">{right.whatText}</p>
            </div>
            {left?.image ? (
              <div
                className={`manhwa-inset-crop${isLightBg ? ' manhwa-hero-media--light' : ''}`}
                aria-hidden="true"
              >
                <img
                  src={left.image}
                  alt=""
                  className="manhwa-inset-img"
                  style={{ objectPosition: objPos }}
                />
              </div>
            ) : null}
          </div>

          {/* PANEL 3: TRAP / TWIST */}
          <div className="manhwa-panel manhwa-panel--twist">
            <div className="manhwa-twist-bg" aria-hidden="true" />
            <span className="manhwa-panel-badge manhwa-panel-badge--crimson">
              <ShieldCheck size={11} aria-hidden="true" />
              <span>{right.whyTitle}</span>
            </span>
            <p className="manhwa-panel-text manhwa-panel-text--twist">{right.whyText}</p>
          </div>

          {/* PANEL 4: HERO LESSON (Action Beats) */}
          <div className="manhwa-panel manhwa-panel--lesson">
            <span className="manhwa-panel-badge manhwa-panel-badge--ink">
              <CheckCircle2 size={11} aria-hidden="true" />
              <span>HERO LESSON</span>
            </span>
            <div className="manhwa-beats-grid">
              {right.tips.map((tip, idx) => (
                <div key={tip} className="manhwa-beat-card">
                  <span className="manhwa-beat-num">0{idx + 1}</span>
                  <span className="manhwa-beat-text">{tip}</span>
                </div>
              ))}
            </div>
          </div>

          {/* REMEMBER! Rectangular Narration / Caption Box */}
          <div className="manhwa-remember-box">
            <span className="manhwa-remember-tag">
              <Pin size={11} aria-hidden="true" />
              <span>REMEMBER!</span>
            </span>
            <span className="manhwa-remember-text">{right.remember}</span>
          </div>
        </div>
      )}
    </article>
  );
}

/**
 * Foreground presentation of the selected medieval tome:
 * - extracting / centered / returning: 3D shelf-to-center flight & return
 * - opening / open / closing: Ornate Chapters sidebar + 2-page medieval comic spread
 *   with 3D spine-hinged page-turn animation
 */
export function FloatingBook({
  stage,
  selectedCopy,
  originRect,
  onCenteredBookClick,
  onCloseOpenBook,
  onReturnToShelf,
}) {
  const centeredBtnRef = useRef(null);
  const closeBookBtnRef = useRef(null);
  const turnTimerRef = useRef(null);

  const [spreadIndex, setSpreadIndex] = useState(() => {
    try {
      const saved = Number(localStorage.getItem('cyber_chronicles_bookmark'));
      return Number.isFinite(saved) && saved >= 0 && saved < GRAPHIC_NOVEL_SPREADS.length ? saved : 0;
    } catch {
      return 0;
    }
  });
  const [turnDirection, setTurnDirection] = useState(null);
  const [isTurning, setIsTurning] = useState(false);

  useEffect(() => {
    if (stage === 'centered') centeredBtnRef.current?.focus();
    else if (stage === 'open') closeBookBtnRef.current?.focus();
  }, [stage]);

  useEffect(() => {
    if (stage !== 'open') {
      setSpreadIndex(0);
      setTurnDirection(null);
      setIsTurning(false);
    }
  }, [stage]);

  useEffect(() => {
    return () => {
      if (turnTimerRef.current) clearTimeout(turnTimerRef.current);
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key !== 'Escape') return;
      if (stage === 'open') onCloseOpenBook();
      else if (stage === 'centered') onReturnToShelf();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onCloseOpenBook, onReturnToShelf, stage]);

  const jumpToSpread = (targetIndex) => {
    if (isTurning || stage !== 'open' || targetIndex === spreadIndex) return;
    if (targetIndex < 0 || targetIndex >= GRAPHIC_NOVEL_SPREADS.length) return;
    if (turnTimerRef.current) {
      clearTimeout(turnTimerRef.current);
      turnTimerRef.current = null;
    }
    playPaperRustle();
    const direction = targetIndex > spreadIndex ? 'next' : 'prev';
    setIsTurning(true);
    setTurnDirection(direction);
    turnTimerRef.current = window.setTimeout(() => {
      turnTimerRef.current = null;
      setSpreadIndex(targetIndex);
      try {
        localStorage.setItem('cyber_chronicles_bookmark', String(targetIndex));
      } catch {
        // Ignore storage errors
      }
      setIsTurning(false);
      setTurnDirection(null);
    }, 640);
  };

  const extractStyle = useMemo(() => {
    if (!originRect || typeof window === 'undefined') {
      return { '--extract-x': '0px', '--extract-y': '-40px', '--extract-scale': '0.45' };
    }
    const dx = originRect.centerX - window.innerWidth / 2;
    const dy = originRect.centerY - window.innerHeight / 2;
    const targetWidth = Math.min(370, window.innerWidth * 0.86);
    const ratio = Math.max(0.24, Math.min(0.85, originRect.width / targetWidth));
    return {
      '--extract-x': `${dx.toFixed(1)}px`,
      '--extract-y': `${dy.toFixed(1)}px`,
      '--extract-scale': ratio.toFixed(3),
    };
  }, [originRect]);

  const isBusy =
    stage === 'extracting' || stage === 'opening' || stage === 'closing' || stage === 'returning';
  const isBookOpenFlow = stage === 'opening' || stage === 'open' || stage === 'closing';
  const bookTitle = selectedCopy?.title || FEATURED_BOOK.title;
  const currentSpread = BOOK_SPREADS[spreadIndex] || BOOK_SPREADS[0];
  const totalPages = BOOK_SPREADS.length * 2;

  const activeGraphicSpread =
    GRAPHIC_NOVEL_SPREADS[spreadIndex] || GRAPHIC_NOVEL_SPREADS[0];
  const totalGraphicPages = GRAPHIC_NOVEL_SPREADS.length * 2;
  const activeLeftNum = stage === 'open' ? activeGraphicSpread.leftPageNumber : currentSpread.left.pageNumber;
  const activeRightNum = stage === 'open' ? activeGraphicSpread.rightPageNumber : currentSpread.right.pageNumber;
  const activeTotalPages = stage === 'open' ? totalGraphicPages : totalPages;

  const stageLabel =
    stage === 'extracting'
      ? `Drawing from ${selectedCopy?.shelfLabel || 'Center Bookshelf'}...`
      : stage === 'centered'
        ? `${bookTitle} · Click Tome to Open`
        : stage === 'opening'
          ? 'Opening Ancient Cover...'
          : stage === 'open'
            ? `${bookTitle} · Pages ${activeLeftNum}–${activeRightNum} / ${activeTotalPages}`
            : stage === 'closing'
              ? 'Closing Ancient Cover...'
              : 'Returning Tome to Shelf...';

  return (
    <div
      className={`book-overlay-scrim book-overlay-scrim--${stage}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="floating-book-dialog-title"
    >
      <div className={`floating-book-stage floating-book-stage--${stage}`}>
        <div className="floating-stage-topbar">
          <span className="stage-status-chip" role="status" aria-live="polite">
            <BookOpen size={14} aria-hidden="true" />
            <span>{stageLabel}</span>
          </span>

          {stage !== 'open' ? (
            <button
              type="button"
              className="stage-close-btn"
              onClick={onReturnToShelf}
              disabled={isBusy}
              aria-label="Return book to library shelf"
            >
              <X size={16} aria-hidden="true" />
              <span>Return to Shelf</span>
            </button>
          ) : null}
        </div>

        <h2 id="floating-book-dialog-title" className="sr-only">
          {bookTitle}
        </h2>

        <div className={`floating-book-layout floating-book-layout--${stage}`}>
          {isBookOpenFlow ? (
            <div className={`open-spread-workspace open-spread-shell--${stage}`}>

              {/* 2-Page Open Book Spread */}
              <div className="open-spread-shell">
                <div className="open-spread-book">
                  {stage === 'open' ? (
                    <div
                      style={{
                        gridColumn: '1 / -1',
                        width: '100%',
                        height: '100%',
                        minHeight: '460px',
                        display: 'flex',
                      }}
                    >
                      <GraphicNovelSpread
                        spread={activeGraphicSpread}
                        canTurnPrev={!isTurning && stage === 'open' && spreadIndex > 0}
                        canTurnNext={
                          !isTurning &&
                          stage === 'open' &&
                          spreadIndex < GRAPHIC_NOVEL_SPREADS.length - 1
                        }
                        onTurnPrev={() => jumpToSpread(spreadIndex - 1)}
                        onTurnNext={() => jumpToSpread(spreadIndex + 1)}
                        onLessonCheck={() => {
                          // Clean hook ready for Phase 3 interactive lesson-check modal
                        }}
                      />
                    </div>
                  ) : (
                    <>
                      <SpreadLeftPage
                        spread={currentSpread}
                        canTurnPrev={!isTurning && stage === 'open' && spreadIndex > 0}
                        onTurnPrev={() => jumpToSpread(spreadIndex - 1)}
                      />
                      <div className="open-spread-spine" aria-hidden="true" />
                      <SpreadRightPage
                        spread={currentSpread}
                        canTurnNext={!isTurning && stage === 'open' && spreadIndex < BOOK_SPREADS.length - 1}
                        onTurnNext={() => jumpToSpread(spreadIndex + 1)}
                        bookTitle={bookTitle}
                        onReturnToShelf={onCloseOpenBook}
                      />
                    </>
                  )}

                  {isTurning && turnDirection ? (
                    <div
                      className={`turning-sheet-3d turning-sheet-3d--${turnDirection}`}
                      aria-hidden="true"
                    >
                      <div className="turning-sheet-face turning-sheet-face--front">
                        {currentSpread?.left?.image ? (
                          <img
                            src={currentSpread.left.image}
                            alt=""
                            className="turning-sheet-watermark"
                          />
                        ) : null}
                      </div>
                      <div className="turning-sheet-face turning-sheet-face--back">
                        {currentSpread?.left?.image ? (
                          <img
                            src={currentSpread.left.image}
                            alt=""
                            className="turning-sheet-watermark"
                          />
                        ) : null}
                      </div>
                    </div>
                  ) : null}
                </div>

                {/* Bottom Bar: Page X / Y | Close Book */}
                <div className="spread-controls-bar">
                  <span className="spread-page-indicator">
                    Page {activeLeftNum}–{activeRightNum} / {activeTotalPages}
                  </span>

                  <button
                    ref={closeBookBtnRef}
                    type="button"
                    className="cta-secondary"
                    onClick={onCloseOpenBook}
                    disabled={isTurning || stage !== 'open'}
                  >
                    <BookX size={16} aria-hidden="true" />
                    <span>Close Book</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div
              style={extractStyle}
              className={`ancient-tome-wrapper ${
                stage === 'extracting' ? 'ancient-tome-wrapper--extracting' : ''
              } ${stage === 'centered' ? 'ancient-tome-wrapper--floating' : ''} ${
                stage === 'returning' ? 'ancient-tome-wrapper--returning' : ''
              }`}
            >
              {stage === 'centered' ? (
                <button
                  ref={centeredBtnRef}
                  type="button"
                  className="centered-book-trigger"
                  onClick={onCenteredBookClick}
                  aria-label={`Open ${bookTitle}`}
                >
                  <BookCover
                    bookMeta={selectedCopy}
                    lockState="locked"
                    lockInteractive={false}
                    onUnlockClasp={() => {}}
                  />
                  <span className="centered-book-hint" aria-hidden="true">
                    <Sparkles size={14} />
                    <span>Click the tome to open</span>
                  </span>
                </button>
              ) : (
                <div className="centered-book-static">
                  {stage === 'extracting' ? (
                    <div className="extraction-magic-motes" aria-hidden="true">
                      <span className="magic-mote magic-mote--1" />
                      <span className="magic-mote magic-mote--2" />
                      <span className="magic-mote magic-mote--3" />
                      <span className="magic-mote magic-mote--4" />
                      <span className="magic-mote magic-mote--5" />
                      <span className="magic-mote magic-mote--6" />
                    </div>
                  ) : null}
                  <BookCover
                    bookMeta={selectedCopy}
                    lockState="locked"
                    lockInteractive={false}
                    onUnlockClasp={() => {}}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
