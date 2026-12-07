// Лабораторна робота №9. Медіатека Rosa Bella.

var audioFiles = ["morning", "evening", "winter"];
var audioNames = ["Ранкова кава", "Рожевий вечір", "Зимовий розпродаж"];
var videoFiles = ["cream", "collection", "shop"];
var videoNames = ["Як наносити крем", "Нова колекція Dermia Winter", "Наш магазин у Чернівцях"];
var currentTrack = 0;

function initMedia() {
  var audio = document.getElementById("audio-player");
  var video = document.getElementById("video-player");
  audio.volume = 0.8;

  // коли трек закінчився, вмикаємо наступний
  audio.onended = function () {
    if (document.getElementById("next-box").checked && !audio.loop) {
      setAudio((currentTrack + 1) % audioFiles.length);
    }
  };
  audio.onplay = function () {
    video.pause(); // одночасно грає тільки щось одне
    showNow("Звучить: " + audioNames[currentTrack]);
  };
  video.onplay = function () {
    audio.pause();
    showNow("Відео: " + document.getElementById("video-caption").innerHTML);
  };
  markTrack();
}

function showNow(text) {
  document.getElementById("now-playing").innerHTML = text;
}

// вибір треку (з меню або зі списку відтворення)
function setAudio(i) {
  var audio = document.getElementById("audio-player");
  currentTrack = i;
  // змінюємо обидва джерела source і перезавантажуємо плеєр
  var sources = audio.getElementsByTagName("source");
  sources[0].src = "audio/" + audioFiles[i] + ".mp3";
  sources[1].src = "audio/" + audioFiles[i] + ".ogg";
  audio.load();
  audio.play();
  document.getElementById("audio-caption").innerHTML = audioNames[i];
  document.getElementById("audio-select").selectedIndex = i;
  markTrack();
}

// виділяємо поточний трек у списку
function markTrack() {
  var items = document.getElementById("playlist").getElementsByTagName("li");
  for (var i = 0; i < items.length; i++) {
    if (i == currentTrack) {
      items[i].className = "active";
    } else {
      items[i].className = "";
    }
  }
}

function setVolume(v) {
  document.getElementById("audio-player").volume = v / 100;
  document.getElementById("video-player").volume = v / 100;
  document.getElementById("vol-out").value = v;
}

function setLoop(on) {
  document.getElementById("audio-player").loop = on;
}

function setVideo(i) {
  var video = document.getElementById("video-player");
  var sources = video.getElementsByTagName("source");
  sources[0].src = "video/" + videoFiles[i] + ".mp4";
  sources[1].src = "video/" + videoFiles[i] + ".webm";
  video.poster = "video/" + videoFiles[i] + ".jpg";
  video.load();
  video.playbackRate = Number(document.getElementById("speed").value);
  video.play();
  document.getElementById("video-caption").innerHTML = videoNames[i];
  document.getElementById("video-select").selectedIndex = i;
}

function setSpeed(v) {
  document.getElementById("video-player").playbackRate = Number(v);
}

// показати тільки один розділ бібліотеки
function showSection(name) {
  var parts = ["audio", "video", "photo", "other"];
  document.forms["libMenu"].section.value = name; // перемикач у меню
  for (var i = 0; i < parts.length; i++) {
    var el = document.getElementById(parts[i] + "-part");
    if (name == "all" || name == parts[i]) {
      el.style.display = "block";
    } else {
      el.style.display = "none";
    }
  }
}

// пошук по назві
function findMedia() {
  var text = document.getElementById("media-search").value.trim().toLowerCase();
  if (text == "") {
    showNow("Введіть назву для пошуку");
    return;
  }
  for (var i = 0; i < audioNames.length; i++) {
    if (audioNames[i].toLowerCase().indexOf(text) != -1) {
      showSection("audio");
      setAudio(i);
      return;
    }
  }
  for (var j = 0; j < videoNames.length; j++) {
    if (videoNames[j].toLowerCase().indexOf(text) != -1) {
      showSection("video");
      setVideo(j);
      return;
    }
  }
  showNow("Нічого не знайдено за запитом \"" + text + "\"");
}

// перевірка, які формати підтримує браузер (canPlayType)
function answer(v) {
  if (v == "probably") return "так";
  if (v == "maybe") return "можливо";
  return "ні";
}

function checkSupport() {
  var a = document.createElement("audio");
  var v = document.createElement("video");
  var res = "";
  if (!a.canPlayType) {
    res = "Браузер не підтримує HTML5 медіа";
  } else {
    res += "MP3: " + answer(a.canPlayType('audio/mpeg; codecs="mp3"')) + "<br>";
    res += "OGG (vorbis): " + answer(a.canPlayType('audio/ogg; codecs="vorbis"')) + "<br>";
    res += "MP4 (H.264): " + answer(v.canPlayType('video/mp4; codecs="avc1.42E01E, mp4a.40.2"')) + "<br>";
    res += "WebM (VP8): " + answer(v.canPlayType('video/webm; codecs="vp8, vorbis"')) + "<br>";
    res += "OGG (theora): " + answer(v.canPlayType('video/ogg; codecs="theora, vorbis"'));
  }
  document.getElementById("support-result").innerHTML = res;
}
