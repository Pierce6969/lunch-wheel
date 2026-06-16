const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");

const foodInput = document.getElementById("foodInput");
const spinBtn = document.getElementById("spinBtn");
const updateBtn = document.getElementById("updateBtn");
const result = document.getElementById("result");

let foods = [];
let currentRotation = 0;
let isSpinning = false;

const colors = [
  "#ffbe0b",
  "#fb5607",
  "#ff006e",
  "#8338ec",
  "#3a86ff",
  "#06d6a0",
  "#f15bb5",
  "#00bbf9"
];

function getFoods() {
  return foodInput.value
    .split(/,|\n/)
    .map(food => food.trim())
    .filter(food => food !== "");
}

function drawWheel() {
  foods = getFoods();

  if (foods.length === 0) {
    foods = ["請輸入餐點"];
  }

  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const radius = 170;
  const sliceAngle = (2 * Math.PI) / foods.length;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  foods.forEach((food, index) => {
    const startAngle = index * sliceAngle;
    const endAngle = startAngle + sliceAngle;

    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, startAngle, endAngle);
    ctx.closePath();

    ctx.fillStyle = colors[index % colors.length];
    ctx.fill();

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(startAngle + sliceAngle / 2);

    ctx.textAlign = "right";
    ctx.fillStyle = "white";
    ctx.font = "bold 16px Microsoft JhengHei";
    ctx.fillText(food, radius - 15, 5);

    ctx.restore();
  });
}

function spinWheel() {
  if (isSpinning) {
    return;
  }

  foods = getFoods();

  if (foods.length < 2) {
    result.textContent = "請至少輸入兩個餐點！";
    drawWheel();
    return;
  }

  isSpinning = true;
  result.textContent = "轉盤轉動中...";

  const selectedIndex = Math.floor(Math.random() * foods.length);
  const sliceDegree = 360 / foods.length;

  const targetDegree =
    360 * 5 +
    (360 - selectedIndex * sliceDegree) -
    sliceDegree / 2;

  currentRotation += targetDegree;

  canvas.style.transform = `rotate(${currentRotation}deg)`;

  setTimeout(() => {
    result.textContent = `今天就吃：${foods[selectedIndex]}！`;
    isSpinning = false;
  }, 4000);
}

spinBtn.addEventListener("click", spinWheel);

updateBtn.addEventListener("click", () => {
  canvas.style.transform = `rotate(0deg)`;
  currentRotation = 0;
  result.textContent = "今天吃什麼呢？";
  drawWheel();
});

drawWheel();