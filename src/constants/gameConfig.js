// ─── GAME STATES ───
export const STATES = {
  MENU: 0,
  PLAYING: 1,
  GAME_OVER: 2,
};

// ─── DIFFICULTY PRESETS ───
export const DIFFICULTIES = {
  easy: {
    n: 3,
    label: "Easy",
    desc: "4 symbols/card",
    time: 60,
    symbolsPerCard: 4,
  },
  medium: {
    n: 5,
    label: "Medium",
    desc: "6 symbols/card",
    time: 90,
    symbolsPerCard: 6,
  },
  hard: {
    n: 7,
    label: "Hard",
    desc: "8 symbols/card",
    time: 120,
    symbolsPerCard: 8,
  },
};

// ─── SYMBOLS (57 needed for n=7) ───
export const ALL_SYMBOLS = [
  "🌟","🔥","🐸","💎","🎵","🔑","🎯","🌈","⚡","🍄",
  "🦋","🌺","🎪","🚀","🐙","🎭","🍕","🦊","🌊","💫",
  "🎸","🐝","🍀","🔮","🎲","🦄","🌻","🍩","🐳","⭐",
  "🎨","🦁","🍉","🔔","🐧","🌸","🎬","🦜","🍭","🔷",
  "🐠","🌵","🎹","🦀","🍇","💜","🐢","🌙","🎺","🦅",
  "🍊","🔶","🐬","🌿","🎻","🦉","🍋",
];
