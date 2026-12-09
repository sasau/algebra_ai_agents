import { useEffect, useReducer } from 'react';
import Board from './components/Board.jsx';
import Mark from './components/Mark.jsx';
import { chooseComputerMove, COMPUTER_DELAY_MS } from './game/computer.js';
import { createInitialState, gameReducer } from './game/reducer.js';
import { evaluateBoard, getTurn } from './game/rules.js';

function ModeIcon({ computer = false }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {computer ? (
        <><rect x="3" y="4" width="18" height="13" rx="3" /><path d="M8 21h8m-4-4v4M8 10h.01M16 10h.01M9 13h6" /></>
      ) : (
        <><circle cx="9" cy="7" r="3" /><path d="M3 20v-2a6 6 0 0 1 12 0v2m2-16a3 3 0 0 1 0 6m1 4a5 5 0 0 1 3 4v2" /></>
      )}
    </svg>
  );
}

function getStatus(outcome, turn, mode) {
  if (outcome.status === 'won') {
    return {
      title: `${outcome.winner} wins!`,
      detail: mode === 'computer'
        ? (outcome.winner === 'X' ? 'Nicely played. Ready for another?' : 'The computer takes this one. Try again?')
        : 'Three in a row. A well-earned victory.',
      mark: outcome.winner,
    };
  }
  if (outcome.status === 'draw') {
    return { title: 'It’s a draw!', detail: 'A good match. Go again?', mark: null };
  }
  if (mode === 'computer' && turn === 'O') {
    return { title: 'Computer’s turn', detail: 'O is finding its next move…', mark: 'O' };
  }
  return {
    title: `${turn}’s turn`,
    detail: mode === 'computer' ? 'You’re X. Pick an empty square.' : `Player ${turn}, pick an empty square.`,
    mark: turn,
  };
}

export default function App() {
  const [state, dispatch] = useReducer(gameReducer, undefined, createInitialState);
  const outcome = evaluateBoard(state.board);
  const turn = getTurn(state.board);
  const ply = state.board.filter((cell) => cell !== null).length;
  const computerTurn = state.mode === 'computer' && turn === 'O' && outcome.status === 'playing';
  const status = getStatus(outcome, turn, state.mode);

  useEffect(() => {
    if (!computerTurn) return undefined;

    const timer = window.setTimeout(() => {
      const index = chooseComputerMove(state.board);
      if (index !== null) {
        dispatch({ type: 'COMPUTER_MOVE', index, roundId: state.roundId, ply });
      }
    }, COMPUTER_DELAY_MS);

    // Reset, mode changes, and StrictMode effect replay cancel scheduled work.
    return () => window.clearTimeout(timer);
  }, [computerTurn, state.board, state.roundId, ply]);

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="wordmark" href="./" aria-label="Tic-tac-toe home">
          <span className="wordmark__symbol" aria-hidden="true"><span /><span /><span /><span /></span>
          tic · tac · toe
        </a>
        <span className="header-note"><span aria-hidden="true" /> A little friendly competition</span>
      </header>

      <main className="play-layout">
        <section className="intro" aria-labelledby="page-title">
          <span className="eyebrow"><span className="tiny-star" aria-hidden="true">✳</span> THE CLASSIC, REPLAYED</span>
          <h1 id="page-title">Make your<br /><em>move.</em></h1>
          <p className="intro__copy">Three in a row. Two ways to play.<br />Challenge a friend or take on the computer.</p>

          <div className="friendly-marks" aria-hidden="true">
            <div className="friendly-marks__tile friendly-marks__tile--x"><Mark mark="X" /></div>
            <div className="friendly-marks__tile friendly-marks__tile--o"><Mark mark="O" /></div>
            <svg className="friendly-marks__spark" viewBox="0 0 64 64" fill="none"><path d="m32 8 2 17 14-10-10 15 18 2-18 3 10 14-15-9-1 17-3-18-14 10 9-15-17-2 18-3-10-14 15 10Z" /></svg>
          </div>

          <p className="how-to"><span className="how-to__number">01—09</span> Take turns. Claim a square.<br /><span className="how-to__indent">Make a row, column, or diagonal.</span></p>
        </section>

        <section className="game-area" aria-label="Play tic-tac-toe">
          <div className="game-card">
            <div className="mode-picker" role="group" aria-label="Game mode">
              <button type="button" aria-pressed={state.mode === 'pvp'} onClick={() => dispatch({ type: 'SET_MODE', mode: 'pvp' })}>
                <ModeIcon /><span>Player vs player</span>
              </button>
              <button type="button" aria-pressed={state.mode === 'computer'} onClick={() => dispatch({ type: 'SET_MODE', mode: 'computer' })}>
                <ModeIcon computer /><span>Player vs computer</span>
              </button>
            </div>

            <div className={`game-status${computerTurn ? ' game-status--thinking' : ''}`} role="status" aria-live="polite" aria-atomic="true">
              <span className={`game-status__icon${status.mark ? '' : ' game-status__icon--draw'}`} aria-hidden="true">
                {status.mark ? <Mark mark={status.mark} /> : '='}
              </span>
              <div><h2>{status.title}</h2><p>{status.detail}</p></div>
            </div>

            <Board
              board={state.board}
              winningCells={outcome.winningCells}
              locked={computerTurn || outcome.status !== 'playing'}
              turn={turn}
              onMove={(index) => dispatch({ type: 'HUMAN_MOVE', index, roundId: state.roundId, ply })}
            />

            <button className="new-game" type="button" onClick={() => dispatch({ type: 'NEW_GAME' })}>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1.5 7M4 4v6h6" /></svg>
              New game
            </button>
          </div>
          <p className="match-note">{state.mode === 'computer' ? 'YOU ARE X' : 'X GOES FIRST'}<span aria-hidden="true">·</span>{state.mode === 'computer' ? 'COMPUTER IS O' : 'ONE SCREEN, TWO PLAYERS'}</p>
        </section>
      </main>

      <footer className="site-footer"><span>A small game. A good break.</span><span>Have fun out there <span aria-hidden="true">↗</span></span></footer>
    </div>
  );
}
