const nameInput = document.getElementById("nameInput");
const openCard = document.getElementById("openCard");
const start = document.getElementById("start");
const card = document.getElementById("card");
const recipient = document.getElementById("recipient");
const back = document.getElementById("back");

function openGreeting() {
  const name = nameInput.value.trim();
  if (!name) {
    nameInput.focus();
    nameInput.style.borderColor = "#ef4444";
    return;
  }
  recipient.textContent = name + "!";
  nameInput.style.borderColor = "";
  start.style.opacity = "0";
  start.style.transform = "scale(.94)";
  setTimeout(() => {
    start.style.display = "none";
    card.className = "card show";
  }, 300);
}

function changeName() {
  card.className = "card";
  card.style.display = "none";
  start.style.display = "block";
  start.style.opacity = "1";
  start.style.transform = "scale(1)";
  nameInput.value = "";
  nameInput.focus();
}

openCard.addEventListener("click", openGreeting);
back.addEventListener("click", changeName);
nameInput.addEventListener("keydown", event => {
  if (event.key === "Enter") openGreeting();
});
