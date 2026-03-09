const GRID_COUNT = 20;
const BOARD_SIZE = 600;
const CELL_SIZE = BOARD_SIZE / GRID_COUNT;
const TICK_MS = 140;

const canvas = document.getElementById("game-board");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");
const statusEl = document.getElementById("status");
const overlayEl = document.getElementById("overlay");
const overlayTextEl = document.getElementById("overlay-text");
const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");

let snake = [];
let direction = { x: 1, y: 0 };
let nextDirection = { x: 1, y: 0 };
let food = { x: 0, y: 0 };
let score = 0;
let gameTimer = null;
let isRunning = false;

function initState() {
  snake = [
    { x: 9, y: 10 },
    { x: 8, y: 10 },
    { x: 7, y: 10 },
  ];
  direction = { x: 1, y: 0 };
  nextDirection = { x: 1, y: 0 };
  score = 0;
  updateScore();
  placeFood();
  draw();
}

function startGame() {
  if (isRunning) {
    return;
  }
  isRunning = true;
  statusEl.textContent = "游戏进行中";
  statusEl.classList.remove("danger");
  overlayEl.classList.add("hidden");

  if (gameTimer) {
    clearInterval(gameTimer);
  }
  gameTimer = setInterval(tick, TICK_MS);
}

function restartGame() {
  if (gameTimer) {
    clearInterval(gameTimer);
    gameTimer = null;
  }
  isRunning = false;
  initState();
  overlayTextEl.textContent = "点击“开始游戏”继续";
  overlayEl.classList.remove("hidden");
  statusEl.textContent = "已重置，准备开始";
  statusEl.classList.remove("danger");
}

function endGame() {
  isRunning = false;
  clearInterval(gameTimer);
  gameTimer = null;
  overlayTextEl.textContent = `游戏结束，最终得分 ${score}`;
  overlayEl.classList.remove("hidden");
  statusEl.textContent = "游戏结束，点击重新开始";
  statusEl.classList.add("danger");
}

function tick() {
  direction = { ...nextDirection };
  const head = snake[0];
  const newHead = {
    x: head.x + direction.x,
    y: head.y + direction.y,
  };
  const willEat = newHead.x === food.x && newHead.y === food.y;

  if (isCollision(newHead, willEat)) {
    endGame();
    return;
  }

  snake.unshift(newHead);

  if (willEat) {
    score += 1;
    updateScore();
    placeFood();
  } else {
    snake.pop();
  }

  draw();
}

function updateScore() {
  scoreEl.textContent = String(score);
}

function isCollision(pos, willEat) {
  const hitWall = pos.x < 0 || pos.y < 0 || pos.x >= GRID_COUNT || pos.y >= GRID_COUNT;
  if (hitWall) {
    return true;
  }
  const collisionBody = willEat ? snake : snake.slice(0, -1);
  return collisionBody.some((segment) => segment.x === pos.x && segment.y === pos.y);
}

function placeFood() {
  let nextFood = null;
  do {
    nextFood = {
      x: Math.floor(Math.random() * GRID_COUNT),
      y: Math.floor(Math.random() * GRID_COUNT),
    };
  } while (snake.some((segment) => segment.x === nextFood.x && segment.y === nextFood.y));

  food = nextFood;
}

function drawCell(pos, color, radius = 0) {
  const x = pos.x * CELL_SIZE;
  const y = pos.y * CELL_SIZE;
  const inset = 2;
  const size = CELL_SIZE - inset * 2;

  ctx.fillStyle = color;
  if (radius > 0) {
    const px = x + inset;
    const py = y + inset;
    ctx.beginPath();
    ctx.roundRect(px, py, size, size, radius);
    ctx.fill();
  } else {
    ctx.fillRect(x + inset, y + inset, size, size);
  }
}

function draw() {
  ctx.clearRect(0, 0, BOARD_SIZE, BOARD_SIZE);

  snake.forEach((segment, index) => {
    if (index === 0) {
      drawCell(segment, "#126437", 8);
      return;
    }
    drawCell(segment, "#1f8f4f", 7);
  });

  drawCell(food, "#db6b3f", 10);
}

function handleDirectionInput(event) {
  const keyToDirection = {
    ArrowUp: { x: 0, y: -1 },
    ArrowDown: { x: 0, y: 1 },
    ArrowLeft: { x: -1, y: 0 },
    ArrowRight: { x: 1, y: 0 },
  };

  const next = keyToDirection[event.key];
  if (!next) {
    return;
  }

  const isOpposite = next.x === -direction.x && next.y === -direction.y;
  if (isOpposite) {
    return;
  }

  nextDirection = next;
  event.preventDefault();
}

window.addEventListener("keydown", handleDirectionInput);
startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", restartGame);

initState();
