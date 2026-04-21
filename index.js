let btn = document.querySelector(".press");
let katya = document.querySelector(".katya");
let imgKatya = katya.querySelector(".img");
let textKatya = katya.querySelector("p");
let arrow = document.querySelector(".arrow");
let arrowLeft = document.querySelector(".arrow__left");

let imgToggleInterval = null;

btn.addEventListener("click", () => {
  // запускаем анимацию
  katya.style.animation = "an 2s linear forwards";

  katya.addEventListener(
    "animationend",
    () => {
      katya.style.animation = "";
      katya.style.left = "0px";
    },
    { once: true }
  );

  // если уже есть интервал — не создаём новый
  if (!imgToggleInterval) {
    imgToggleInterval = setInterval(() => {
      const currentBg =
        getComputedStyle(imgKatya).getPropertyValue("background-image");

      if (currentBg.includes("Katya.png")) {
        imgKatya.style.backgroundImage = `url("./Katya2.png")`;
      } else {
        imgKatya.style.backgroundImage = `url("./Katya.png")`;
      }
    }, 300);
  }
});

function playAudio() {
  let audio = document.getElementById("myAudio");
  audio.play();
}
