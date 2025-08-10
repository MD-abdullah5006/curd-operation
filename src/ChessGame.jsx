import React, { useState } from "react";

const initialBoard = [
  ["br", "bn", "bb", "bq", "bk", "bb", "bn", "br"],
  ["bp", "bp", "bp", "bp", "bp", "bp", "bp", "bp"],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  ["wp", "wp", "wp", "wp", "wp", "wp", "wp", "wp"],
  ["wr", "wn", "wb", "wq", "wk", "wb", "wn", "wr"],
];

const unicodePieces = {
  wk: "♔",
  wq: "♕",
  wr: "♖",
  wb: "♗",
  wn: "♘",
  wp: "♙",
  bk: "♚",
  bq: "♛",
  br: "♜",
  bb: "♝",
  bn: "♞",
  bp: "♟",
};

function isInsideBoard(x, y) {
  return x >= 0 && x < 8 && y >= 0 && y < 8;
}

function getPieceColor(piece) {
  if (!piece) return null;
  return piece[0]; // 'w' or 'b'
}

function getOpponentColor(color) {
  return color === "w" ? "b" : "w";
}

function getValidMoves(board, x, y) {
  const piece = board[x][y];
  if (!piece) return [];
  const color = piece[0];
  const type = piece[1];
  const moves = [];

  const directions = {
    n: [-1, 0],
    s: [1, 0],
    e: [0, 1],
    w: [0, -1],
    ne: [-1, 1],
    nw: [-1, -1],
    se: [1, 1],
    sw: [1, -1],
  };

  switch (type) {
    case "p": {
      const dir = color === "w" ? -1 : 1;
      const startRow = color === "w" ? 6 : 1;
      if (isInsideBoard(x + dir, y) && !board[x + dir][y]) {
        moves.push([x + dir, y]);
        if (x === startRow && !board[x + 2 * dir][y]) {
          moves.push([x + 2 * dir, y]);
        }
      }
      for (let dy of [-1, 1]) {
        const nx = x + dir;
        const ny = y + dy;
        if (
          isInsideBoard(nx, ny) &&
          board[nx][ny] &&
          getPieceColor(board[nx][ny]) === getOpponentColor(color)
        ) {
          moves.push([nx, ny]);
        }
      }
      break;
    }
    case "r": {
      for (let dirKey of ["n", "s", "e", "w"]) {
        const [dx, dy] = directions[dirKey];
        let nx = x + dx;
        let ny = y + dy;
        while (isInsideBoard(nx, ny)) {
          if (!board[nx][ny]) {
            moves.push([nx, ny]);
          } else {
            if (getPieceColor(board[nx][ny]) !== color) {
              moves.push([nx, ny]);
            }
            break;
          }
          nx += dx;
          ny += dy;
        }
      }
      break;
    }
    case "b": {
      for (let dirKey of ["ne", "nw", "se", "sw"]) {
        const [dx, dy] = directions[dirKey];
        let nx = x + dx;
        let ny = y + dy;
        while (isInsideBoard(nx, ny)) {
          if (!board[nx][ny]) {
            moves.push([nx, ny]);
          } else {
            if (getPieceColor(board[nx][ny]) !== color) {
              moves.push([nx, ny]);
            }
            break;
          }
          nx += dx;
          ny += dy;
        }
      }
      break;
    }
    case "q": {
      for (let dirKey of ["n", "s", "e", "w", "ne", "nw", "se", "sw"]) {
        const [dx, dy] = directions[dirKey];
        let nx = x + dx;
        let ny = y + dy;
        while (isInsideBoard(nx, ny)) {
          if (!board[nx][ny]) {
            moves.push([nx, ny]);
          } else {
            if (getPieceColor(board[nx][ny]) !== color) {
              moves.push([nx, ny]);
            }
            break;
          }
          nx += dx;
          ny += dy;
        }
      }
      break;
    }
    case "k": {
      for (let dirKey of ["n", "s", "e", "w", "ne", "nw", "se", "sw"]) {
        const [dx, dy] = directions[dirKey];
        const nx = x + dx;
        const ny = y + dy;
        if (isInsideBoard(nx, ny)) {
          if (!board[nx][ny] || getPieceColor(board[nx][ny]) !== color) {
            moves.push([nx, ny]);
          }
        }
      }
      break;
    }
    case "n": {
      const knightMoves = [
        [-2, -1],
        [-2, 1],
        [-1, -2],
        [-1, 2],
        [1, -2],
        [1, 2],
        [2, -1],
        [2, 1],
      ];
      for (let [dx, dy] of knightMoves) {
        const nx = x + dx;
        const ny = y + dy;
        if (isInsideBoard(nx, ny)) {
          if (!board[nx][ny] || getPieceColor(board[nx][ny]) !== color) {
            moves.push([nx, ny]);
          }
        }
      }
      break;
    }
    default:
      break;
  }

  return moves;
}

export default function ChessGame() {
  const [board, setBoard] = useState(initialBoard);
  const [selected, setSelected] = useState(null);
  const [validMoves, setValidMoves] = useState([]);
  const [turn, setTurn] = useState("w");

  function handleSquareClick(x, y) {
    const piece = board[x][y];
    const pieceColor = getPieceColor(piece);

    if (selected) {
      const isMoveValid = validMoves.some(
        ([mx, my]) => mx === x && my === y
      );
      if (isMoveValid) {
        const newBoard = board.map((row) => row.slice());
        newBoard[x][y] = newBoard[selected[0]][selected[1]];
        newBoard[selected[0]][selected[1]] = null;
        setBoard(newBoard);
        setSelected(null);
        setValidMoves([]);
        setTurn(getOpponentColor(turn));
        return;
      }
      if (piece && pieceColor === turn) {
        const moves = getValidMoves(board, x, y);
        setSelected([x, y]);
        setValidMoves(moves);
        return;
      }
      setSelected(null);
      setValidMoves([]);
    } else {
      if (piece && pieceColor === turn) {
        const moves = getValidMoves(board, x, y);
        setSelected([x, y]);
        setValidMoves(moves);
      }
    }
  }

  return (
    <div style={{ maxWidth: 480, margin: "20px auto", userSelect: "none" }}>
      <h2 style={{ textAlign: "center" }}>
        Chess - {turn === "w" ? "White" : "Black"}'s Turn
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(8, 1fr)",
          border: "2px solid #333",
          borderRadius: 8,
          overflow: "hidden",
          boxShadow: "0 0 10px rgba(0,0,0,0.3)",
        }}
      >
        {board.map((row, x) =>
          row.map((piece, y) => {
            const isSelected =
              selected && selected[0] === x && selected[1] === y;
            const isValidMove = validMoves.some(
              ([mx, my]) => mx === x && my === y
            );
            const isDarkSquare = (x + y) % 2 === 1;
            const bgColor = isSelected
              ? "#4caf50"
              : isValidMove
              ? "#a5d6a7"
              : isDarkSquare
              ? "#769656"
              : "#eeeed2";

            return (
              <div
                key={`${x}-${y}`}
                onClick={() => handleSquareClick(x, y)}
                style={{
                  width: 60,
                  height: 60,
                  backgroundColor: bgColor,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontSize: 36,
                  cursor:
                    piece && getPieceColor(piece) === turn
                      ? "pointer"
                      : isValidMove
                      ? "pointer"
                      : "default",
                  userSelect: "none",
                  border: isSelected ? "2px solid #2e7d32" : "1px solid #555",
                  boxSizing: "border-box",
                }}
                aria-label={`Square ${x + 1}${String.fromCharCode(65 + y)}`}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSquareClick(x, y);
                  }
                }}
              >
                {piece ? unicodePieces[piece] : ""}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}