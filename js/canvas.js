// Лабораторна робота №8. Варіант 9. Малюнок на полотні canvas.

var canvas, context;
var xc = 110, yc = 210;   // початок координат на полотні
var koef = 50;            // одна одиниця = 50 пікселів

// параметри анімації
var timer = null;
var step = 0;
var angle = 0;      // кут повороту прямокутника
var moveX = 0;      // зсув кола
var scale = 1;      // масштаб нижнього кола
var jump = 0;       // підскок квадрата
var extra = [];     // фігури, додані кліком миші

window.onload = function () {
  canvas = document.getElementById("drawingCanvas");
  context = canvas.getContext("2d");
  canvas.addEventListener("mousedown", doMouseDown, false);
  drawAll();
};

// переведення координат малюнка в пікселі полотна
function px(x) { return xc + x * koef; }
function py(y) { return yc - y * koef; }

// осі координат з поділками
function drawAxes() {
  context.beginPath();
  context.lineWidth = 2;
  context.strokeStyle = "black";
  // вісь X
  context.moveTo(10, yc);
  context.lineTo(canvas.width - 10, yc);
  context.lineTo(canvas.width - 20, yc - 5);
  context.moveTo(canvas.width - 10, yc);
  context.lineTo(canvas.width - 20, yc + 5);
  // вісь Y
  context.moveTo(xc, canvas.height - 10);
  context.lineTo(xc, 10);
  context.lineTo(xc - 5, 20);
  context.moveTo(xc, 10);
  context.lineTo(xc + 5, 20);
  context.stroke();

  // поділки і числа
  context.beginPath();
  context.lineWidth = 1.5;
  context.font = "15px Times New Roman";
  context.fillStyle = "black";
  for (var i = 1; i <= 8; i++) {
    context.moveTo(px(i), yc - 5);
    context.lineTo(px(i), yc + 5);
    context.fillText(i, px(i) + 3, yc + 18);
  }
  for (var j = -3; j <= 3; j++) {
    if (j == 0) continue;
    context.moveTo(xc - 5, py(j));
    context.lineTo(xc + 5, py(j));
    context.fillText(j, xc - 22, py(j) + 5);
  }
  context.stroke();
  context.fillText("0", xc - 15, yc + 18);
  context.fillText("X", canvas.width - 20, yc + 22);
  context.fillText("Y", xc + 10, 20);
}

// квадрат 1x1, (x, y) - лівий нижній кут
function square(x, y) {
  context.beginPath();
  context.rect(px(x), py(y + 1), koef, koef);
  context.fillStyle = "blue";
  context.fill();
  context.lineWidth = 1.5;
  context.strokeStyle = "black";
  context.stroke();
}

// коло з центром (x, y) і радіусом r
function circle(x, y, r, color) {
  context.beginPath();
  context.arc(px(x), py(y), r * koef, 0, 2 * Math.PI);
  context.fillStyle = color;
  context.fill();
  context.lineWidth = 1.5;
  context.strokeStyle = "black";
  context.stroke();
}

function drawAll() {
  context.clearRect(0, 0, canvas.width, canvas.height);

  // нерухомі квадрати
  square(5, 1);
  square(0, -2);
  square(3, -2);
  square(5, -2);

  // 1. квадрат (0..1, 1..2) підскакує
  square(0, 1 + jump);

  // 2. квадрат (4..5, -1..0) обертається навколо свого центру
  context.save();
  context.translate(px(4.5), py(-0.5));
  context.rotate(-angle);
  context.beginPath();
  context.rect(-koef / 2, -koef / 2, koef, koef);
  context.fillStyle = "blue";
  context.fill();
  context.strokeStyle = "black";
  context.stroke();
  context.restore();

  // 3. прямокутник (2..4, 2..3) обертається навколо свого центру
  context.save();
  context.translate(px(3), py(2.5));
  context.rotate(angle);
  context.beginPath();
  context.rect(-koef, -koef / 2, 2 * koef, koef);
  context.fillStyle = "blue";
  context.fill();
  context.lineWidth = 1.5;
  context.strokeStyle = "black";
  context.stroke();
  context.restore();

  // 4. кола: праве відʼїжджає вправо і змінює колір, нижнє змінює розмір
  circle(2, 1, 1, "blue");
  var color = "blue";
  if (moveX > 0) color = "rgb(" + Math.round(moveX * 120) + ", 0, 255)";
  circle(4 + moveX, 1, 1, color);
  circle(2, -1, scale, "blue");

  // фігури, додані кліком
  for (var i = 0; i < extra.length; i++) {
    drawRhombus(extra[i].x, extra[i].y);
  }

  drawAxes();
}

// один крок анімації
function animStep() {
  step++;
  angle = step * Math.PI / 60;
  moveX = (1 - Math.cos(step / 20)) ;          // від 0 до 2 і назад
  scale = 0.75 + 0.25 * Math.cos(step / 15);   // від 0.5 до 1
  jump = Math.abs(Math.sin(step / 10)) * 0.8;  // підскок до 0.8 одиниці
  drawAll();
}

function startAnim() {
  if (timer == null) {
    timer = setInterval(animStep, 30);
    document.getElementById("status").innerHTML = "Анімація працює";
  }
}

function stopAnim() {
  clearInterval(timer);
  timer = null;
  document.getElementById("status").innerHTML = "Анімацію зупинено";
}

function resetAnim() {
  stopAnim();
  step = 0; angle = 0; moveX = 0; scale = 1; jump = 0;
  extra = [];
  drawAll();
  document.getElementById("status").innerHTML = "Малюнок у початковому стані";
}

// ромб з градієнтом у точці кліку
function drawRhombus(xe, ye) {
  var k = 25;
  context.beginPath();
  context.moveTo(xe, ye - k);
  context.lineTo(xe + k, ye);
  context.lineTo(xe, ye + k);
  context.lineTo(xe - k, ye);
  context.closePath();
  var grad = context.createLinearGradient(xe - k, ye, xe + k, ye);
  grad.addColorStop(0, "#ec407a");
  grad.addColorStop(1, "gold");
  context.fillStyle = grad;
  context.fill();
  context.lineWidth = 2;
  context.strokeStyle = "#880e4f";
  context.stroke();
}

function doMouseDown(event) {
  var rect = canvas.getBoundingClientRect();
  var xe = event.clientX - rect.left;
  var ye = event.clientY - rect.top;
  extra.push({ x: xe, y: ye });
  drawAll();
  document.getElementById("status").innerHTML = "Додано ромб у точці (" +
    Math.round(xe) + ", " + Math.round(ye) + ")";
}
