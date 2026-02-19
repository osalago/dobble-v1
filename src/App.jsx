import { STATES } from "./constants";
import { useGameState, useRotation } from "./hooks";
import { ParticleBurst } from "./components";
import { MenuScreen, PlayScreen, GameOverScreen } from "./sections";
import { keyframes, layout } from "./styles";

/**
 * Root application component.
 * Composes hooks → sections → components.
 */
export default function App() {
  const game = useGameState();
  const { rotationEnabled, toggleRotation } = useRotation(false);

  return (
    <div style={layout.app}>
      {/* Inject global keyframes */}
      <style>{keyframes}</style>

      {/* Particle effects (always mounted) */}
      <ParticleBurst {...game.particles} />

      {/* ─── Screens ─── */}
      {game.gameState === STATES.MENU && (
        <MenuScreen
          onStartGame={game.startGame}
          rotationEnabled={rotationEnabled}
          onToggleRotation={toggleRotation}
        />
      )}

      {game.gameState === STATES.PLAYING && (
        <PlayScreen
          centerCard={game.centerCard}
          playerCard={game.playerCard}
          score={game.score}
          streak={game.streak}
          timeLeft={game.timeLeft}
          config={game.config}
          cardsRemaining={game.cardsRemaining}
          correctFlash={game.correctFlash}
          wrongFlash={game.wrongFlash}
          cardSeedCenter={game.cardSeedCenter}
          cardSeedPlayer={game.cardSeedPlayer}
          flipKeyCenter={game.flipKeyCenter}
          flipKeyPlayer={game.flipKeyPlayer}
          rotationEnabled={rotationEnabled}
          onSymbolClick={game.handleSymbolClick}
          onGoToMenu={game.goToMenu}
          onToggleRotation={toggleRotation}
        />
      )}

      {game.gameState === STATES.GAME_OVER && (
        <GameOverScreen
          timeLeft={game.timeLeft}
          score={game.score}
          bestStreak={game.bestStreak}
          avgTime={game.avgTime}
          matchTimes={game.matchTimes}
          config={game.config}
          onPlayAgain={() => game.startGame(game.difficulty)}
          onGoToMenu={game.goToMenu}
        />
      )}
    </div>
  );
}
