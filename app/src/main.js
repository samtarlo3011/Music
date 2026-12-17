import "./style.css";
let val = 0;
const title = document.getElementById("song");
const form = document.getElementById("getsong");
const file = document.getElementById("songf");
const song = document.getElementById("ss");
const nxt = document.getElementById("switch");
const titlel = document.getElementById("stitle");
const like = document.getElementById("like");
const list = [];
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const zu = file.files[0];
  let help = URL.createObjectURL(zu);
  list.push({ name: title.value, url: help, liked: false });
  song.src = help;
  song.load();
  titlel.innerHTML = `${title.value}`;
  val = list.length - 1;
  title.value = "";
});
nxt.addEventListener("click", function () {
  val = (val + 1) % list.length;
  song.src = list[val].url;
  song.load();
  titlel.innerHTML = `${list[val].name}`;
});
like.addEventListener("click", function () {
  list[val].liked = true;
});
