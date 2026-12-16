const button = document.getElementById("btn");
const target1 = document.getElementById("img1");
const target2 = document.getElementById("img2");




button.addEventListener("click", () => {
  const sound = new Audio("sitedata/popue.mp3");
  sound.volume = 0.25;

  sound.addEventListener("play", () => {
    target2.classList.remove("invisible");
    target2.classList.add("stretched");
    target1.classList.add("invisible");
  });
  sound.addEventListener("ended", () => {
    target2.classList.add("invisible");
    target2.classList.remove("stretched");
    target1.classList.remove("invisible");
  });

  sound.currentTime = 0;
  sound.play();
  });