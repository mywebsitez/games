const changeBtn = document.getElementById("changeBtn");

const colors = ["lightblue", "lightgreen", "lightyellow", "lightpink"];

let colorIndex = 0;

changeBtn.addEventListener("click", function () {
  document.body.style.backgroundColor = colors[colorIndex];

  colorIndex++;

  if (colorIndx >= colorIndex.length) {
    colorIndex = 0;
  }
});
