// Лабораторна робота №7. Обробка подій головного вікна (тег <body>).

// коротке спливаюче повідомлення в правому нижньому куті + запис у консоль
function showMessage(text) {
  console.log("Подія: " + text);

  var box = document.getElementById("toast");
  if (box == null) {
    box = document.createElement("div");
    box.id = "toast";
    box.className = "toast";
    document.body.appendChild(box);
  }
  box.innerHTML = text;
  box.style.display = "block";

  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(function () {
    box.style.display = "none";
  }, 2500);

  // якщо на сторінці є журнал подій, дописуємо туди
  var log = document.getElementById("event-log");
  if (log != null) {
    var time = new Date().toLocaleTimeString();
    log.value = time + "  " + text + "\n" + log.value;
  }
}

// onload: сторінку повністю завантажено
function pageLoaded() {
  var last = localStorage.getItem("lastExit");
  if (last != null) {
    showMessage("onload: сторінку завантажено. Минулий вихід зі сторінки: " + last);
  } else {
    showMessage("onload: сторінку повністю завантажено");
  }
}

// onunload: користувач залишає сторінку (повідомлення вже не побачити, тому запам'ятовуємо час)
function pageUnload() {
  localStorage.setItem("lastExit", new Date().toLocaleString());
}

function pageResize() {
  showMessage("onresize: розмір вікна " + window.innerWidth + " x " + window.innerHeight);
}

function pageFocus() { showMessage("onfocus: вікно отримало фокус"); }
function pageBlur() { showMessage("onblur: вікно втратило фокус"); }
function beforePrint() { showMessage("onbeforeprint: підготовка до друку"); }
function afterPrint() { showMessage("onafterprint: друк завершено"); }
function pageShow() { showMessage("onpageshow: сторінка показана"); }
function pageHide() { localStorage.setItem("lastExit", new Date().toLocaleString()); }
function goOnline() { showMessage("ononline: з'єднання з мережею відновлено"); }
function goOffline() { showMessage("onoffline: немає з'єднання з мережею"); }
function hashChanged() { showMessage("onhashchange: адреса змінилась на " + location.hash); }
function historyPop() { showMessage("onpopstate: перехід по історії браузера"); }
function storageChanged(e) { showMessage("onstorage: в іншій вкладці змінено " + e.key); }
function gotMessage(e) { showMessage("onmessage: отримано повідомлення \"" + e.data + "\""); }
function pageError() { showMessage("onerror: на сторінці сталася помилка"); }

// кнопка для перевірки onmessage
function sendMessage() {
  window.postMessage("Привіт від Rosa Bella!", "*");
}
