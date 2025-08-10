import React, { useState, useEffect, useRef } from "react";

const CANVAS_SIZE = 400;
const SCALE = 20;
const ROWS = CANVAS_SIZE / SCALE;
const COLUMNS = CANVAS_SIZE / SCALE;

function randomFoodPosition() {
  return {
    x: Math.floor(Math.random() * COLUMNS),
    y: Math.floor(Math.random() * ROWS),
  };
}

export default function Snake() {
  const canvasRef = useRef(null);
  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [direction, setDirection] = useState({ x: 0, y: 0 });
  const [food, setFood] = useState(randomFoodPosition());
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  // Control snake direction with arrow keys
  useEffect(() => {
    function handleKeyDown(e) {
      switch (e.key) {
        case "ArrowUp":
          if (direction.y === 1) break;
          setDirection({ x: 0, y: -1 });
          break;
        case "ArrowDown":
          if (direction.y === -1) break;
          setDirection({ x: 0, y: 1 });
          break;
        case "ArrowLeft":
          if (direction.x === 1) break;
          setDirection({ x: -1, y: 0 });
          break;
        case "ArrowRight":
          if (direction.x === -1) break;
          setDirection({ x: 1, y: 0 });
          break;
        default:
          break;
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [direction]);

  // Game loop: move snake every 150ms
  useEffect(() => {
    if (gameOver) return;
    const interval = setInterval(() => {
      setSnake((prevSnake) => {
        if (direction.x === 0 && direction.y === 0) return prevSnake;

        const newHead = {
          x: prevSnake[0].x + direction.x,
          y: prevSnake[0].y + direction.y,
        };

        // Check collisions with walls
        if (
          newHead.x < 0 ||
          newHead.x >= COLUMNS ||
          newHead.y < 0 ||
          newHead.y >= ROWS
        ) {
          setGameOver(true);
          return prevSnake;
        }

        // Check collisions with itself
        for (let segment of prevSnake) {
          if (segment.x === newHead.x && segment.y === newHead.y) {
            setGameOver(true);
            return prevSnake;
          }
        }

        let newSnake = [newHead, ...prevSnake];

        // Eat food
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((score) => score + 1);
          setFood(randomFoodPosition());
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [direction, food, gameOver]);

  // Draw snake and food on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    ctx.fillStyle = "red";
    ctx.fillRect(food.x * SCALE, food.y * SCALE, SCALE, SCALE);

    ctx.fillStyle = "lime";
    snake.forEach((segment) => {
      ctx.fillRect(segment.x * SCALE, segment.y * SCALE, SCALE, SCALE);
    });
  }, [snake, food]);

  function restart() {
    setSnake([{ x: 10, y: 10 }]);
    setDirection({ x: 0, y: 0 });
    setFood(randomFoodPosition());
    setScore(0);
    setGameOver(false);
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
        marginTop: 20,
      }}
    >
      <canvas
        ref={canvasRef}
        width={CANVAS_SIZE}
        height={CANVAS_SIZE}
        style={{ border: "2px solid #333", backgroundColor: "#000" }}
      />
      <div style={{ marginTop: 10, color: "#333", fontSize: 18 }}>Score: {score}</div>
      {gameOver && (
        <div style={{ marginTop: 10, color: "red", fontWeight: "bold", fontSize: 20 }}>
          Game Over
        </div>
      )}
      <button
        onClick={restart}
        style={{
          marginTop: 15,
          padding: "8px 16px",
          fontSize: 16,
          cursor: "pointer",
          borderRadius: 4,
          border: "none",
          backgroundColor: "#28a745",
          color: "white",
        }}
      >
        Restart
      </button>
    </div>
  );
}