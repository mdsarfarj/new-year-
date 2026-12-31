
document.addEventListener("DOMContentLoaded", () => {

  "use strict";

  const c = window.SITE_CONFIG || {};

  // =====================================
  // 1. WEBSITE TEXT CONFIGURATION
  // =====================================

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


  // =====================================
  // 2. MAIN PHOTO
  // =====================================

  const photo = document.getElementById("photo");

  if (photo) {

    if (c.photo) {
      photo.src = c.photo;
    } else {
      photo.alt = "No main photo configured";
    }

    photo.onerror = () => {
      console.error("Main photo could not load:", photo.src);
    };

  }


  // =====================================
  // 3. SURPRISE BUTTON
  // =====================================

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

      openBtn.disabled = true;

    });

  }


  // =====================================
  // 4. COUPLE PHOTO GALLERY
  // =====================================

  const memories = [
    {
      src: "./memory-1.jpg",
      caption: "A lovely little day"
    },
    {
      src: "./memory-2.jpg",
      caption: "Smiles worth remembering"
    },
    {
      src: "./memory-3.jpg",
      caption: "A moment together"
    },
    {
      src: "./memory-4.jpg",
      caption: "Colourful memories"
    },
    {
      src: "./memory-5.jpg",
      caption: "One more favourite"
    }
  ];

  const gallery = document.getElementById("gallery");

  if (gallery) {

    gallery.innerHTML = "";

    memories.forEach((memory, index) => {

      const card = document.createElement("figure");

      card.className = "memory-card";

      const img = document.createElement("img");

      img.src = memory.src;
      img.alt = `Couple memory ${index + 1}`;
      img.loading = "lazy";
      img.decoding = "async";

      img.onerror = () => {

        console.error("Gallery image missing:", memory.src);

        card.classList.add("image-error");

        img.alt = "Image unavailable";

      };

      const caption = document.createElement("figcaption");

      caption.textContent = memory.caption;

      card.appendChild(img);
      card.appendChild(caption);

      gallery.appendChild(card);

    });

  }


  // =====================================
  // 5. BACKGROUND MUSIC
  // =====================================

  const music = document.getElementById("backgroundMusic");

  const musicBtn = document.getElementById("musicBtn");

  if (music && musicBtn) {

    music.src = "./our-song.mp3";

    music.loop = true;

    music.preload = "none";

    // Play / Pause
    musicBtn.addEventListener("click", async () => {

      if (music.paused) {

        try {

          musicBtn.disabled = true;

          musicBtn.textContent = "♫ Loading...";

          await music.play();

          musicBtn.textContent = "♫ Pause our song";

          musicBtn.setAttribute("aria-pressed", "true");

        } catch (error) {

          console.error("Music playback failed:", error);

          musicBtn.textContent = "♫ Song unavailable";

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


    // Audio finished
    music.addEventListener("ended", () => {

      musicBtn.textContent = "♫ Play our song";

      musicBtn.setAttribute("aria-pressed", "false");

    });


    // Audio loading error
    music.addEventListener("error", () => {

      console.error(
        "Audio file could not be loaded:",
        music.currentSrc,
        music.error
      );

      musicBtn.textContent = "♫ Song unavailable";

    });


    // Playback state
    music.addEventListener("playing", () => {

      musicBtn.textContent = "♫ Pause our song";

      musicBtn.setAttribute("aria-pressed", "true");

    });

    music.addEventListener("pause", () => {

      musicBtn.textContent = "♫ Play our song";

      musicBtn.setAttribute("aria-pressed", "false");

    });

  }

});
