(() => {
  "use strict";

  const config = window.SITE_CONFIG || {};

  const get = id => document.getElementById(id);

  const welcome = get("welcome");
  const surprise = get("surprise");
  const openBtn = get("openBtn");
  const music = get("backgroundMusic");

  let opened = false;

  // PERSONAL TEXT
  const setText = (id, value) => {
    const element = get(id);
    if (element && value) {
      element.textContent = value;
    }
  };

  setText("eyebrow", config.eyebrow);
  setText("headline", config.headline);
  setText("intro", config.intro);
  setText("noteTitle", config.noteTitle);
  setText("letter", config.letter);
  setText("signature", config.signature);
  setText("year", config.year);

  // KEEP MUSIC IN ROOT DIRECTORY
  if (music) {
    const source = music.querySelector("source");

    if (source) {
      source.src = "./our-song.mp3";
      music.load();
    }

    music.loop = true;
    music.preload = "auto";
  }

  // SPARKLES
  const field = document.querySelector(".sparkles");

  if (field) {
    for (let i = 0; i < 40; i++) {
      const dot = document.createElement("i");

      dot.style.left = `${Math.random() * 100}%`;
      dot.style.top = `${Math.random() * 100}%`;
      dot.style.animationDelay = `${Math.random() * 7}s`;
      dot.style.animationDuration = `${5 + Math.random() * 7}s`;

      field.appendChild(dot);
    }
  }

  // FINAL WISH MUST BE THE LAST SECTION
  const finalWish = get("newYearWish");
  const footer = get("footer");

  if (finalWish && footer) {
    finalWish.insertAdjacentElement("beforebegin", footer);
  }

  // OPEN SURPRISE
  if (openBtn) {
    openBtn.addEventListener("click", async () => {

      if (opened) return;

      opened = true;
      openBtn.disabled = true;

      welcome.classList.add("leaving");

      setTimeout(() => {
        welcome.classList.add("hidden");
        surprise.classList.remove("hidden");

        // Reveal all sections only after clicking
        document.querySelectorAll(
          "#memories, #letterSection, #wishes, #newYearWish, #footer"
        ).forEach(section => {
          section.classList.remove("hidden");
        });

        // Start background music from 20 seconds
        playMusic();

        // Activate scroll animations
        activateAnimations();

        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });

      }, 650);
    });
  }

  // MUSIC STARTS AT 00:20
  async function playMusic() {
    if (!music) return;

    const startMusic = async () => {
      try {
        music.currentTime = 20;
        await music.play();
      } catch (error) {
        console.warn("Music playback could not start:", error);
      }
    };

    if (music.readyState >= 1) {
      await startMusic();
    } else {
      music.addEventListener(
        "loadedmetadata",
        startMusic,
        { once: true }
      );

      music.load();
    }
  }

  // SCROLL REVEAL ANIMATIONS
  function activateAnimations() {

    const items = document.querySelectorAll(
      ".section-pad, .footer"
    );

    if (!("IntersectionObserver" in window)) {
      items.forEach(item => item.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    items.forEach(item => observer.observe(item));
  }

  // IMAGE FALLBACK
  document.querySelectorAll(".photo-card img, .last-memory img")
    .forEach(img => {
      img.addEventListener("error", () => {
        img.style.display = "none";
      });
    });

})();
