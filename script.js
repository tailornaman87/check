function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function handleContactSubmit(event) {
  event.preventDefault();
  const form = event.target;

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const date = form.date.value;
  const city = form.city.value.trim();
  const type = form.type.value;
  const message = form.message.value.trim();

  const to = "bookings@balajidjbeats.com"; // TODO: replace with your real booking email
  const subject = encodeURIComponent("Balaji Dj Beats · Booking inquiry");

  const lines = [];
  if (name) lines.push(`Name: ${name}`);
  if (email) lines.push(`Email: ${email}`);
  if (date) lines.push(`Event date: ${date}`);
  if (city) lines.push(`City / Venue: ${city}`);
  if (type) lines.push(`Event type: ${type}`);
  if (message) {
    lines.push("");
    lines.push("Event details:");
    lines.push(message);
  }

  const body = encodeURIComponent(lines.join("\n"));
  const mailtoUrl = `mailto:${to}?subject=${subject}&body=${body}`;

  window.location.href = mailtoUrl;
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear().toString();
  }

  const heroPlayButton = document.getElementById("heroPlayButton");
  const sampleAudio = document.getElementById("sampleAudio");
  if (heroPlayButton && sampleAudio) {
    heroPlayButton.addEventListener("click", () => {
      if (sampleAudio.paused) {
        sampleAudio.play();
        heroPlayButton.innerHTML = '<i class="ri-pause-fill"></i>';
      } else {
        sampleAudio.pause();
        heroPlayButton.innerHTML = '<i class="ri-play-fill"></i>';
      }
    });

    sampleAudio.addEventListener("ended", () => {
      heroPlayButton.innerHTML = '<i class="ri-play-fill"></i>';
    });
  }
});

