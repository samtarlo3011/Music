import './style.css'
import heroImg from './assets/hero.png'
import javascriptLogo from './assets/javascript.svg'
import viteLogo from './assets/vite.svg'
import { setupCounter } from './counter.js'
console.log("hello world");
document.querySelector('#app').innerHTML = `
<p>hello world</p>
`

setupCounter(document.querySelector('#counter'))
