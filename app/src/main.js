import "./style.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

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
  like.style.display = "flex";
  //like.innerHTML = "like"
  title.value = "";
});
nxt.addEventListener("click", function () {
  val = (val + 1) % list.length;
  song.src = list[val].url;
  song.load();
  titlel.innerHTML = `${list[val].name}`;
  if (list[val].liked === false) {
    //  like.innerHTML = "like";
  } else {
    //  like.innerHTML = "unlike";
  }
});
like.addEventListener("click", function () {
  if (list[val].liked === false) {
    list[val].liked = true;
    //  like.innerHTML = "unlike";
  } else {
    list[val].liked = false;
    //  like.innerHTML = "like";
  }
  console.log(list[val].liked);
});
