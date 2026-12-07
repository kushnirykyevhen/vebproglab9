// Лабораторна робота №7. Варіант 9.

// ---------- 2. Події заголовків та тексту ----------

var colors = ["#c2185b", "#8e24aa", "#1e88e5", "#43a047", "#f4511e"];
var colorIndex = 0;

function info(text) {
  document.getElementById("elem-info").innerHTML = text;
}

// onclick: змінюємо колір
function clickHeading(el) {
  colorIndex = (colorIndex + 1) % colors.length;
  el.style.color = colors[colorIndex];
  info("onclick: колір елемента змінено на " + colors[colorIndex]);
}

// ondblclick: збільшуємо або повертаємо розмір шрифту
function dblHeading(el) {
  if (el.style.fontSize == "") {
    el.style.fontSize = "2em";
    info("ondblclick: шрифт збільшено");
  } else {
    el.style.fontSize = "";
    info("ondblclick: шрифт повернуто до звичайного");
  }
}

function overHeading(el) {
  el.style.backgroundColor = "#fde4ec";
  el.style.paddingLeft = "10px";
  info("onmouseover: миша над заголовком");
}

function outHeading(el) {
  el.style.backgroundColor = "";
  el.style.paddingLeft = "";
  info("onmouseout: миша пішла з заголовка");
}

function downHeading(el) {
  el.style.textDecoration = "underline";
  info("onmousedown: кнопку миші натиснуто");
}

function upHeading(el) {
  el.style.textDecoration = "";
  info("onmouseup: кнопку миші відпущено");
}

function moveOver(e) {
  info("onmousemove: x = " + e.clientX + ", y = " + e.clientY);
}

function outMove() {
  info("Миша залишила курсивне слово");
}

// onwheel (старий варіант назви onmousewheel): змінюємо розмір шрифту
var wheelSize = 18;
function wheelHeading(e, el) {
  e.preventDefault();
  if (e.deltaY < 0) {
    wheelSize++;
  } else {
    wheelSize--;
  }
  if (wheelSize < 12) wheelSize = 12;
  if (wheelSize > 36) wheelSize = 36;
  el.style.fontSize = wheelSize + "px";
  info("onmousewheel: розмір шрифту " + wheelSize + "px");
}

function scrollBox(el) {
  info("onscroll: блок прокручено на " + el.scrollTop + "px");
}

// ---------- перетягування в кошик ----------

var basketCount = 0;

function dragStart(e) {
  e.dataTransfer.setData("text", e.target.id);
  e.target.style.opacity = "0.5";
  info("ondragstart: почали перетягувати \"" + e.target.innerHTML + "\"");
}

function dragging(e) {
  e.target.style.borderStyle = "dashed";
}

function dragEnd(e) {
  e.target.style.opacity = "";
  e.target.style.borderStyle = "";
}

function dragEnter(e) {
  document.getElementById("basket").className = "basket basket-active";
  info("ondragenter: товар над кошиком");
}

function dragLeave(e) {
  document.getElementById("basket").className = "basket";
  info("ondragleave: товар вийшов за межі кошика");
}

function dragOver(e) {
  e.preventDefault(); // без цього drop не спрацює
}

function dropItem(e) {
  e.preventDefault();
  var id = e.dataTransfer.getData("text");
  var item = document.getElementById(id);
  var basket = document.getElementById("basket");
  basket.className = "basket";
  basket.appendChild(item);
  item.draggable = false;
  basketCount++;
  document.getElementById("basket-count").innerHTML = "товарів: " + basketCount;
  info("ondrop: \"" + item.innerHTML + "\" покладено в кошик");
}

// ---------- 1. Помилка для перевірки onerror ----------

function makeError() {
  setTimeout(function () {
    notExistingFunction(); // такої функції немає, тому буде помилка
  }, 100);
}

// ---------- 3. Run Task: масив images форми (варіант 3.9) ----------

function runTask() {
  var form = document.forms["showcase"];
  var images = form.getElementsByTagName("img");
  var out = "Форма \"" + form.name + "\"\n";
  out += "Малюнків у формі (img): " + images.length + "\n";
  out += "Усього малюнків на сторінці (document.images): " + document.images.length + "\n\n";

  for (var i = 0; i < images.length; i++) {
    var src = images[i].src;
    var file = src.substring(src.lastIndexOf("/") + 1);
    out += "images[" + i + "]: " + file +
           ", alt = \"" + images[i].alt + "\"" +
           ", розмір " + images[i].width + "x" + images[i].height +
           ", завантажено: " + images[i].complete + "\n";
  }

  // кнопки-зображення теж є малюнками форми
  var inputs = form.getElementsByTagName("input");
  for (var j = 0; j < inputs.length; j++) {
    if (inputs[j].type == "image") {
      out += "input type=image: alt = \"" + inputs[j].alt + "\", висота " + inputs[j].height + "\n";
    }
  }

  document.getElementById("task-out").value = out;
  console.log(out);
}

// ---------- 4. Малюнки ----------

var favorites = [];

function picOver(img, newSrc) {
  img.src = newSrc;
  img.style.transform = "scale(1.15)";
}

function picOut(img, oldSrc) {
  img.src = oldSrc;
  img.style.transform = "";
}

function picClick(img) {
  if (favorites.indexOf(img.alt) == -1) {
    favorites.push(img.alt);
    img.style.borderColor = "#c2185b";
  }
  document.getElementById("fav-line").innerHTML = "Вибране: " + favorites.join(", ");
}

// ---------- 5. Пошук у тексті регулярними виразами ----------

function searchText() {
  var text = document.getElementById("src-text").value;
  var out = "";

  // 5.1 кількість слів (тільки літери, з апострофом)
  var words = text.match(/[A-Za-zА-Яа-яІіЇїЄєҐґ']+/g);
  if (words == null) words = [];
  out += "5.1. Кількість слів: " + words.length + "\n";

  // 5.2.3 слова, що починаються на "г" і закінчуються на "і"
  var re = /^г[а-яіїєґ']*і$/i;
  var found = [];
  for (var i = 0; i < words.length; i++) {
    if (re.test(words[i])) {
      found.push(words[i]);
    }
  }
  out += "5.2.3. Слова на \"г\", що закінчуються на \"і\": " +
         (found.length > 0 ? found.join(", ") : "немає") + " (усього " + found.length + ")\n";

  // 5.3 цифри
  var digits = text.match(/[0-9]/g);
  if (digits == null) digits = [];
  out += "5.3. Цифр у тексті: " + digits.length + " (" + digits.join(" ") + ")\n";

  // 5.4 цілі числа
  var numbers = text.match(/-?\d+/g);
  if (numbers == null) numbers = [];
  out += "5.4. Цілі числа: " + numbers.join(", ") + " (усього " + numbers.length + ")\n";

  document.getElementById("regex-out").value = out;
}

// ---------- 6. Array Task: середнє арифметичне (варіант 6.9) ----------

function arrayTask() {
  var n = Number(document.getElementById("arr-n").value);
  if (n < 1 || n > 50) {
    alert("N має бути від 1 до 50");
    return;
  }

  var a = [];
  for (var i = 0; i < n; i++) {
    a.push(Math.floor(Math.random() * 101) - 50); // від -50 до 50
  }

  var sum = 0;
  for (var j = 0; j < a.length; j++) {
    sum += a[j];
  }
  var avg = sum / n;

  var out = "Масив A (N = " + n + "):\n[" + a.join(", ") + "]\n\n";
  out += "Сума елементів: " + sum + "\n";
  out += "Середнє арифметичне: " + sum + " / " + n + " = " + avg.toFixed(2);

  document.getElementById("array-out").value = out;
  console.log(out);
}
