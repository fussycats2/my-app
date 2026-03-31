import './style.css'

document.getElementById("app").innerText = "Hello, Node.js & Vite!";


const nodeVersion = 24;

if (nodeVersion >= 18) {
  console.log(`현재 Node.js 버전은 ${nodeVersion}입니다.`);
  console.log("최신 버전을 사용 중입니다.");
}

import { greet } from "./utils.js";
console.log(greet("Vite"));

document.querySelector("#click").addEventListener("click", () => {
  console.log("버튼이 클릭되었습니다!");
});