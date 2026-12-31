const c = window.SITE_CONFIG || {};
const put = (id, value) => { if (value !== undefined) document.getElementById(id).textContent = value; };
put("eyebrow", c.eyebrow);
put("headline", c.headline || "Something For You");
put("intro", c.intro);
put("noteTitle", c.noteTitle);
put("letter", c.letter);
put("signature", c.signature);
put("year", c.year || "2027");
if (c.photo) document.getElementById("photo").src = c.photo;
document.getElementById("openBtn").addEventListener("click", () => {
  document.getElementById("surprise").classList.remove("hidden");
  document.getElementById("surprise").scrollIntoView({behavior:"smooth",block:"start"});
  document.getElementById("openBtn").textContent = "Surprise opened ✓";
});

const memories = [
  {src:"assets/photos/memory-1.jpg", caption:"A lovely little day"},
  {src:"assets/photos/memory-2.jpg", caption:"Smiles worth remembering"},
  {src:"assets/photos/memory-3.jpg", caption:"A moment together"},
  {src:"assets/photos/memory-4.jpg", caption:"Colourful memories"},
  {src:"assets/photos/memory-5.jpg", caption:"One more favourite"}
];
const gallery = document.getElementById("gallery");
memories.forEach((memory, index) => {
  const card = document.createElement("figure");
  card.className = "memory-card";
  const img = document.createElement("img");
  img.src = memory.src;
  img.alt = `Tanushree and Sakib — memory ${index + 1}`;
  img.loading = "lazy";
  const caption = document.createElement("figcaption");
  caption.textContent = memory.caption;
  card.append(img, caption);
  gallery.append(card);
});

const music = document.getElementById("backgroundMusic");
const musicBtn = document.getElementById("musicBtn");
musicBtn.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicBtn.textContent = "♫ Pause our song";
      musicBtn.setAttribute("aria-pressed", "true");
    } catch (error) {
      musicBtn.textContent = "Tap to play our song";
    }
  } else {
    music.pause();
    musicBtn.textContent = "♫ Play our song";
    musicBtn.setAttribute("aria-pressed", "false");
  }
});
music.addEventListener("ended", () => {
  musicBtn.textContent = "♫ Play our song";
  musicBtn.setAttribute("aria-pressed", "false");
});
