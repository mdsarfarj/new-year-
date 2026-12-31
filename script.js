
document.addEventListener("DOMContentLoaded", () => {
  const c = window.SITE_CONFIG || {};

  // Update website text
  const put = (id, value) => {
    const element = document.getElementById(id);
    if (element && value !== undefined && value !== null) {
      element.textContent = value;
    }
  };

  put("eyebrow", c.eyebrow);
  put("headline", c.headline || "Something For You");
  put("intro", c.intro);
  put("noteTitle", c.noteTitle);
  put("letter", c.letter);
  put("signature", c.signature);
  put("year", c.year || "2027");

  // Main photo
  const photo = document.getElementById("photo");
  if (photo && c.photo) {
    photo.src = c.photo;
  }

  // Open surprise button
  const openBtn = document.getElementById("openBtn");
  const surprise = document.getElementById("surprise");

  if (openBtn && surprise) {
    openBtn.addEventListener("click", () => {
      surprise.classList.remove("hidden");
      surprise.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

      openBtn.textContent = "Surprise opened ✓";
    });
  }

  // Photo gallery
  const memories = [
    { src: "memory-1.jpg", caption: "A lovely little day" },
    { src: "memory-2.jpg", caption: "Smiles worth remembering" },
    { src: "memory-3.jpg", caption: "A moment together" },
    { src: "memory-4.jpg", caption: "Colourful memories" },
    { src: "memory-5.jpg", caption: "One more favourite" }
  ];

  const gallery = document.getElementById("gallery");

  if (gallery) {
    gallery.innerHTML = "";

    memories.forEach((memory, index) => {
      const card = document.createElement("figure");
      card.className = "memory-card";

      const img = document.createElement("img");
      img.src = memory.src;
      img.alt = `Memory ${index + 1}`;
      img.loading = "lazy";

      const caption = document.createElement("figcaption");
      caption.textContent = memory.caption;

      card.append(img, caption);
      gallery.appendChild(card);
    });
  }

  // Background music
  const music = document.getElementById("backgroundMusic");
  const musicBtn = document.getElementById("musicBtn");

  if (music && musicBtn) {
    music.loop = true;
    music.preload = "auto";

    musicBtn.addEventListener("click", async () => {
      if (music.paused) {
        try {
          musicBtn.disabled = true;
          await music.play();

          musicBtn.textContent = "♫ Pause our song";
          musicBtn.setAttribute("aria-pressed", "true");

        } catch (error) {
          console.error("Music playback failed:", error);

          musicBtn.textContent = "♫ Play failed - Check song file";
          musicBtn.setAttribute("aria-pressed", "false");

        } finally {
          musicBtn.disabled = false;
        }

      } else {
        music.pause();

        musicBtn.textContent = "♫ Play our song";
        musicBtn.setAttribute("aria-pressed", "false");
      }
    });

    // Reset button when music ends
    music.addEventListener("ended", () => {
      musicBtn.textContent = "♫ Play our song";
      musicBtn.setAttribute("aria-pressed", "false");
    });

    // Detect missing audio file
    music.addEventListener("error", () => {
      console.error("Audio file could not be loaded:", music.currentSrc);
      musicBtn.textContent = "♫ Song unavailable";
    });
  }
});
