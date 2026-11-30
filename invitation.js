const music = document.querySelector("#wedding-music");
const musicButton = document.querySelector(".music");
musicButton.hidden = false;
music.volume = 0.4;

function syncMusicButton() {
  musicButton.setAttribute("aria-pressed", String(!music.paused));
}

function playMusic() {
  music.play().catch(syncMusicButton);
}

music.addEventListener("play", syncMusicButton);
music.addEventListener("pause", syncMusicButton);
music.addEventListener("error", () => { musicButton.hidden = true; });

document.querySelectorAll(".open-invitation").forEach((link) => {
  link.addEventListener("click", playMusic, { once: true });
});

musicButton.addEventListener("click", () => {
  if (music.paused) playMusic();
  else music.pause();
});

const form = document.querySelector("#guest-form");
const guest = document.querySelector("#guest-name");
const status = form.querySelector(".form-status");

guest.addEventListener("input", () => guest.setCustomValidity(""));
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!guest.value.trim()) {
    guest.setCustomValidity("Введите имя и фамилию.");
    guest.reportValidity();
    return;
  }
  status.textContent = "Это локальное демо. Ответ не отправлен.";
});

