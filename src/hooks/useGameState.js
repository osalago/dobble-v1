import { useState, useCallback, useEffect, useRef } from "react";
import { STATES, DIFFICULTIES, ALL_SYMBOLS } from "../constants";
import { generateCards, shuffle, findCommon } from "../utils";

/**
 * Core game state hook.
 * Encapsulates deck management, scoring, timer, streak tracking,
 * and match/miss handling.
 */
export function useGameState() {
  const [gameState, setGameState] = useState(STATES.MENU);
  const [difficulty, setDifficulty] = useState("easy");
  const [deck, setDeck] = useState([]);
  const [centerCard, setCenterCard] = useState(null);
  const [playerCard, setPlayerCard] = useState(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [wrongFlash, setWrongFlash] = useState(false);
  const [correctFlash, setCorrectFlash] = useState(null);
  const [cardSeedCenter, setCardSeedCenter] = useState(1);
  const [cardSeedPlayer, setCardSeedPlayer] = useState(1000);
  const [flipKeyCenter, setFlipKeyCenter] = useState(0);
  const [flipKeyPlayer, setFlipKeyPlayer] = useState(0);
  const [particles, setParticles] = useState({
    active: false,
    x: 0,
    y: 0,
    emoji: "✨",
  });
  const [cardsRemaining, setCardsRemaining] = useState(0);
  const [matchTimes, setMatchTimes] = useState([]);

  const lastMatchTime = useRef(Date.now());
  const timerRef = useRef(null);

  // ─── Start a new game ───
  const startGame = useCallback((diff) => {
    const config = DIFFICULTIES[diff];
    const { cards } = generateCards(config.n);
    const shuffled = shuffle(cards);

    setDifficulty(diff);
    setDeck(shuffled.slice(2));
    setCenterCard(shuffled[0]);
    setPlayerCard(shuffled[1]);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setTimeLeft(config.time);
    setCardsRemaining(shuffled.length - 2);
    setMatchTimes([]);
    setCardSeedCenter(Math.floor(Math.random() * 99999));
    setCardSeedPlayer(Math.floor(Math.random() * 99999) + 100000);
    setFlipKeyCenter(0);
    setFlipKeyPlayer(0);
    lastMatchTime.current = Date.now();
    setGameState(STATES.PLAYING);
  }, []);

  // ─── Countdown timer ───
  useEffect(() => {
    if (gameState !== STATES.PLAYING) return;
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          setGameState(STATES.GAME_OVER);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [gameState]);

  // ─── Handle a symbol click ───
  const handleSymbolClick = useCallback(
    (symbolIdx, event) => {
      if (gameState !== STATES.PLAYING) return;

      const common = findCommon(centerCard, playerCard);

      if (symbolIdx === common) {
        // ── Correct match ──
        const now = Date.now();
        const matchTime = (now - lastMatchTime.current) / 1000;
        lastMatchTime.current = now;

        // Particle burst
        setParticles({
          active: true,
          x: event?.clientX || window.innerWidth / 2,
          y: event?.clientY || window.innerHeight / 2,
          emoji: ALL_SYMBOLS[symbolIdx],
        });
        setTimeout(() => setParticles((p) => ({ ...p, active: false })), 700);

        // Scoring
        const streakBonus = streak >= 4 ? 3 : streak >= 2 ? 2 : 1;
        const timeBonus = matchTime < 2 ? 3 : matchTime < 4 ? 2 : 1;
        const points = streakBonus * timeBonus;

        setScore((prev) => prev + points);
        setStreak((prev) => prev + 1);
        setBestStreak((prev) => Math.max(prev, streak + 1));
        setCorrectFlash(symbolIdx);
        setMatchTimes((prev) => [...prev, matchTime]);
        setTimeout(() => setCorrectFlash(null), 400);

        // Advance cards
        if (deck.length > 0) {
          const newDeck = [...deck];
          const nextCard = newDeck.pop();
          setCenterCard(playerCard);
          setPlayerCard(nextCard);
          setDeck(newDeck);
          setCardsRemaining(newDeck.length);
          setCardSeedCenter(cardSeedPlayer);
          setCardSeedPlayer(Math.floor(Math.random() * 99999) + 200000);
          setFlipKeyCenter((prev) => prev + 1);
          setFlipKeyPlayer((prev) => prev + 1);
        } else {
          // All cards matched!
          setGameState(STATES.GAME_OVER);
        }
      } else {
        // ── Wrong match ──
        setWrongFlash(true);
        setStreak(0);
        setTimeLeft((prev) => Math.max(0, prev - 2));
        setTimeout(() => setWrongFlash(false), 400);
      }
    },
    [gameState, centerCard, playerCard, deck, streak, cardSeedPlayer]
  );

  // ─── Go back to menu ───
  const goToMenu = useCallback(() => {
    setGameState(STATES.MENU);
  }, []);

  // ─── Derived values ───
  const avgTime =
    matchTimes.length > 0
      ? (matchTimes.reduce((a, b) => a + b, 0) / matchTimes.length).toFixed(1)
      : "—";

  const config = DIFFICULTIES[difficulty];

  return {
    // State
    gameState,
    difficulty,
    config,
    centerCard,
    playerCard,
    score,
    streak,
    bestStreak,
    timeLeft,
    wrongFlash,
    correctFlash,
    cardSeedCenter,
    cardSeedPlayer,
    flipKeyCenter,
    flipKeyPlayer,
    particles,
    cardsRemaining,
    matchTimes,
    avgTime,

    // Actions
    startGame,
    handleSymbolClick,
    goToMenu,
  };
}
