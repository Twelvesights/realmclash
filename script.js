const form = document.querySelector("#game-form");
const heroName = document.querySelector("#hero-name");
const joinButton = document.querySelector(".join-button");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = heroName.value.trim() || "Unknown Hero";
  const button = form.querySelector(".primary-button");
  button.textContent = `Starting ${name}...`;
  window.setTimeout(() => {
    button.textContent = "Game started";
  }, 700);
});

joinButton.addEventListener("click", () => {
  joinButton.textContent = "Enter code: ___";
  joinButton.focus();
});
