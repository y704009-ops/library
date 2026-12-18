import avengerLogoImg from '../assets/characters/avenger-logo.jpg';
import shuriImg from '../assets/characters/shuri.jpg';
import spidermanImg from '../assets/characters/spiderman.jpg';
import batmanImg from '../assets/characters/batman.jpg';
import gojoImg from '../assets/characters/gojo.jpg';
import lokiImg from '../assets/characters/loki.jpg';
import conanImg from '../assets/characters/conan.jpg';
import ironmanImg from '../assets/characters/ironman.jpg';
import jinwooImg from '../assets/characters/jinwoo.jpg';
import dekuImg from '../assets/characters/deku.jpg';
import narutoImg from '../assets/characters/naruto.jpg';
import captainAmericaImg from '../assets/characters/captain-america.jpg';

const CHARACTER_ARTWORK = [
  { match: ['oracle'], img: avengerLogoImg, quote: 'Teamwork first!' },
  { match: ['shuri'], img: shuriImg, quote: 'Build smart!' },
  { match: ['spider'], img: spidermanImg, quote: 'Think before posting!' },
  { match: ['batman', 'robin'], img: batmanImg, quote: 'Guard your keys!' },
  { match: ['loki'], img: lokiImg, quote: "Don't click traps!" },
  { match: ['naruto', 'goku'], img: narutoImg, quote: 'Stay strong!' },
  { match: ['iron', 'cyborg'], img: ironmanImg, quote: 'Armor up!' },
  { match: ['marin', 'deku', 'all might'], img: dekuImg, quote: 'Stand up & help!' },
  { match: ['dr. strange', 'gojo'], img: gojoImg, quote: 'Keep a barrier!' },
  { match: ['jin-woo', 'arthur'], img: jinwooImg, quote: 'Protect your ID!' },
  { match: ['flash', 'conan', 'tanjiro'], img: conanImg, quote: 'Check the clues!' },
  { match: ['capt', 'wonder'], img: captainAmericaImg, quote: 'Cyber Guardian!' },
];

/**
 * Renders the user-provided character artwork matched to each page's character,
 * with a subtle comic speech caption inside the open book spread.
 */
export function CharacterPortrait({ name }) {
  const key = (name || '').toLowerCase();
  const matched =
    CHARACTER_ARTWORK.find((entry) => entry.match.some((m) => key.includes(m))) ||
    CHARACTER_ARTWORK[0];

  return (
    <div className="spread-char-art-wrap">
      <img
        src={matched.img}
        alt={`${name} character illustration`}
        className="spread-char-img"
      />
      <span className="spread-char-speech">{matched.quote}</span>
    </div>
  );
}
