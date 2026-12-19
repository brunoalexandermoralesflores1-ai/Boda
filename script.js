document.addEventListener("DOMContentLoaded", () => {
  /* Apertura del sobre + inicio de audio tras interacción del usuario */
  const openingScreen = document.getElementById("opening-screen");
  const envelope = document.getElementById("envelope");
  const openButton = document.getElementById("open-invitation");
  const music = document.getElementById("background-music");
  const musicButton = document.getElementById("music-toggle");
  let invitationOpened = false;

  openButton.addEventListener("click", async () => {
    if (invitationOpened) return;
    invitationOpened = true;
    envelope.classList.add("open");
    musicButton.classList.add("active");
    try {
      await music.play();
      musicButton.classList.add("playing");
      musicButton.setAttribute("aria-label", "Pausar música");
    } catch (error) {
      // El invitado podrá iniciar la música desde el control flotante.
      musicButton.classList.remove("playing");
      console.info("Audio pendiente de iniciar manualmente:", error.message);
    }
    window.setTimeout(() => {
      openingScreen.classList.add("hidden");
      document.body.classList.remove("locked");
    }, 1600);
  });

  musicButton.addEventListener("click", async () => {
    if (music.paused) {
      try {
        await music.play();
        musicButton.classList.add("playing");
        musicButton.setAttribute("aria-label", "Pausar música");
      } catch (error) {
        console.info("No se pudo reproducir el audio:", error.message);
      }
    } else {
      music.pause();
      musicButton.classList.remove("playing");
      musicButton.setAttribute("aria-label", "Reproducir música");
    }
  });
  music.addEventListener("pause", () => musicButton.classList.remove("playing"));
  music.addEventListener("play", () => musicButton.classList.add("playing"));

  /* Reveal al hacer scroll */
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealElements.forEach(element => observer.observe(element));
  } else {
    revealElements.forEach(element => element.classList.add("visible"));
  }

  /* Cuenta regresiva al 16 de enero de 2027, mediodía de Perú */
  const weddingDate = new Date("2027-01-16T12:00:00-05:00");
  function updateCountdown() {
    const distance = weddingDate.getTime() - Date.now();
    const values = {
      days: Math.max(0, Math.floor(distance / 86400000)),
      hours: Math.max(0, Math.floor((distance / 3600000) % 24)),
      minutes: Math.max(0, Math.floor((distance / 60000) % 60)),
      seconds: Math.max(0, Math.floor((distance / 1000) % 60))
    };
    Object.entries(values).forEach(([id, value]) => {
      const node = document.getElementById(id);
      if (node) node.textContent = id === "days" ? String(value).padStart(3, "0") : String(value).padStart(2, "0");
    });
    if (distance <= 0) {
      const label = document.querySelector(".countdown-wrap .small-caps");
      if (label) label.textContent = "¡Hoy celebramos el amor!";
    }
  }
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  /* Confirmación WhatsApp con texto precargado */
  const whatsappNumber = "51953211384";
  const message = encodeURIComponent(
    "¡Hola! Quiero confirmar mi asistencia al matrimonio de Shirley y Osmar 💍\n\nFecha: 16 de enero de 2027.\n\n¡Muchas gracias!"
  );
  const rsvpLink = document.getElementById("rsvp-link");
  const rsvpNote = document.getElementById("rsvp-note");
  rsvpLink.href = `https://wa.me/${whatsappNumber}?text=${message}`;
  rsvpLink.target = "_blank";
  rsvpLink.rel = "noopener noreferrer";
  rsvpNote.textContent = "Confirma tu asistencia directamente por WhatsApp.";
});
