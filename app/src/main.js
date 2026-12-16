import "./style.css";
import heroImg from "./assets/hero.png";
import javascriptLogo from "./assets/javascript.svg";
import viteLogo from "./assets/vite.svg";

const x = document.getElementById("song");
const y = document.getElementById("getname");
const z = document.getElementById("songf");
const list = {};
y.addEventListener("submit", function (event) {
  event.preventDefault();
  const zu = z.files[0];
  let help = URL.createObjectURL(zu);
  list[x.value] = help;
  document.getElementById("songs").insertAdjacentHTML("beforeend", `
  <p>${x.value}</p>
    <audio controls src=${help}></audio>`);
  x.value = ""
});
