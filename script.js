let text = document.querySelector(".text");
let yes = document.querySelector(".yes");
let no = document.querySelector(".no");
let btns = document.querySelector(".btns");
let count = 1;

no.addEventListener("click", () => {
  count++;

  yes.style.transform = `scale(${count})`;

  if (count === 2) {
    text.textContent = "WEHH?😞";
    text.style.fontSize = "80px";
  } else if (count === 3) {
    text.textContent = "WEHH?😢";
    text.style.fontSize = "100px";
  } else if (count === 4) {
    text.textContent = "WEHH?😭";
    text.style.fontSize = "120px";
  }
});

yes.addEventListener("click", () => {
  count = 1;

  yes.style.transform = `scale(${count})`;
  text.textContent =
    "Thank You Very Much Po!!! Happy Valentines Po Ulit!😊😃💖💗";
  text.style.fontSize = "35px";
  btns.style.display = "none";
});
