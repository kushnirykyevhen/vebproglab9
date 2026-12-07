// Лабораторна робота №5. Контроль введення даних у формі замовлення.

// при завантаженні сторінки
function initForm() {
  calcSum();
  updateProgress();
}

// пошук товару у списку datalist
function checkSearch() {
  var text = document.getElementById("q").value.trim().toLowerCase();
  var res = document.getElementById("search-result");
  var options = document.getElementById("goods-list").options;
  var found = 0;

  if (text == "") {
    res.value = "Введіть назву товару!";
    return false;
  }
  for (var i = 0; i < options.length; i++) {
    if (options[i].value.toLowerCase().indexOf(text) != -1) {
      found++;
    }
  }
  if (found > 0) {
    res.value = "Знайдено товарів: " + found;
  } else {
    res.value = "Нічого не знайдено";
  }
  return false; // сторінку не перезавантажуємо
}

// підрахунок суми замовлення
function calcSum() {
  var price = Number(document.getElementById("product").value);
  var count = Number(document.getElementById("count").value);
  var sum = price * count;

  document.getElementById("sum").value = sum + " грн";

  var meter = document.getElementById("free-meter");
  meter.value = sum;
  if (sum >= 1000) {
    document.getElementById("free-text").innerHTML = "доставка безкоштовна!";
  } else {
    document.getElementById("free-text").innerHTML = "потрібно ще " + (1000 - sum) + " грн";
  }
  updateProgress();
}

// скільки обов'язкових полів заповнено
function updateProgress() {
  var ids = ["client-name", "phone", "pass", "product", "count", "deliv-date", "address"];
  var filled = 0;
  for (var i = 0; i < ids.length; i++) {
    var v = document.getElementById(ids[i]).value;
    if (v != "" && v != "0") {
      filled++;
    }
  }
  document.getElementById("fill-progress").value = filled;
  document.getElementById("fill-text").innerHTML = filled + " з " + ids.length;
}

// позначити поле як помилкове
function markField(id, isError) {
  var el = document.getElementById(id);
  if (isError) {
    el.className = "field-error";
  } else {
    el.className = "";
  }
}

// головна перевірка форми
function checkForm() {
  var errors = [];

  var name = document.getElementById("client-name").value.trim();
  var phone = document.getElementById("phone").value.trim();
  var pass = document.getElementById("pass").value;
  var product = document.getElementById("product").value;
  var count = Number(document.getElementById("count").value);
  var date = document.getElementById("deliv-date").value;
  var address = document.getElementById("address").value.trim();

  // ім'я: тільки літери, пробіл, апостроф, мінімум 2 слова
  var nameOk = /^[A-Za-zА-Яа-яІіЇїЄєҐґ']{2,}\s+[A-Za-zА-Яа-яІіЇїЄєҐґ']{2,}$/.test(name);
  if (!nameOk) errors.push("Введіть ім'я та прізвище (два слова, тільки літери).");
  markField("client-name", !nameOk);

  // телефон: +380 і 9 цифр
  var phoneOk = /^\+380[0-9]{9}$/.test(phone);
  if (!phoneOk) errors.push("Телефон має бути у форматі +380XXXXXXXXX.");
  markField("phone", !phoneOk);

  // пароль: 6 символів, є літера і цифра
  var passOk = pass.length >= 6 && /[0-9]/.test(pass) && /[A-Za-z]/.test(pass);
  if (!passOk) errors.push("Пароль: не менше 6 символів, латинські літери та цифри.");
  markField("pass", !passOk);

  if (product == "0") errors.push("Оберіть товар зі списку.");
  markField("product", product == "0");

  var countOk = count >= 1 && count <= 10;
  if (!countOk) errors.push("Кількість має бути від 1 до 10.");
  markField("count", !countOk);

  var dateOk = date != "" && date >= "2026-12-01T09:00" && date <= "2026-12-31T20:00";
  if (!dateOk) errors.push("Оберіть дату доставки у грудні 2026 року.");
  markField("deliv-date", !dateOk);

  var addrOk = address.length >= 10;
  if (!addrOk) errors.push("Адреса занадто коротка (мінімум 10 символів).");
  markField("address", !addrOk);

  var box = document.getElementById("errors");
  if (errors.length > 0) {
    var html = "<b>Знайдено помилок: " + errors.length + "</b><ul>";
    for (var i = 0; i < errors.length; i++) {
      html += "<li>" + errors[i] + "</li>";
    }
    html += "</ul>";
    box.className = "errors show-err";
    box.innerHTML = html;
    return false;
  }

  box.className = "errors show-ok";
  box.innerHTML = "Дякуємо, " + name + "! Замовлення на суму " +
    document.getElementById("sum").value + " прийнято.";
  return false; // без відправки на сервер (action="#")
}

// очищення форми
function resetForm() {
  var box = document.getElementById("errors");
  box.className = "errors";
  box.innerHTML = "";
  setTimeout(initForm, 10);
}
