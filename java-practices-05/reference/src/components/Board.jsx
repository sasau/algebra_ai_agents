import Mark from './Mark.jsx';

export default function Board({ board, winningCells, locked, turn, onMove }) {
  return (
    <div className={`board board--${turn.toLowerCase()}`} role="group" aria-label="Tic-tac-toe board">
      {board.map((mark, index) => {
        const winning = winningCells.includes(index);
        const unavailable = locked || mark !== null;
        const row = Math.floor(index / 3) + 1;
        const column = (index % 3) + 1;

        return (
          <button
            type="button"
            className={`cell${winning ? ' cell--winning' : ''}`}
            key={index}
            aria-label={`Row ${row}, column ${column}, ${mark ?? 'empty'}${winning ? ', winning cell' : ''}`}
            aria-disabled={unavailable}
            data-testid={`cell-${index}`}
            data-mark={mark ?? undefined}
            data-winning={winning ? 'true' : undefined}
            onClick={() => { if (!unavailable) onMove(index); }}
          >
            {mark ? <Mark mark={mark} /> : <span className="cell__hint" aria-hidden="true">+</span>}
            {winning && <span className="cell__winning-line" aria-hidden="true" />}
          </button>
        );
      })}
    </div>
  );
}
