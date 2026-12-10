
// Ano automático no rodapé
document.getElementById("year").textContent =
  new Date().getFullYear();

// Menu para celular
const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  const opened = navigation.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(opened));
  menuToggle.textContent = opened ? "✕" : "☰";
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Carregar vídeos do arquivo JSON
const grid = document.getElementById("video-grid");

async function loadVideos() {
  try {
    const response = await fetch("./videos.json");

    if (!response.ok) {
      throw new Error("Não foi possível carregar os vídeos.");
    }

    const videos = await response.json();

    grid.innerHTML = "";

    if (!Array.isArray(videos) || videos.length === 0) {
      grid.innerHTML =
        '<div class="video-empty">Novos vídeos em breve! Acompanhe nosso canal no YouTube.</div>';
      return;
    }

    videos.forEach(video => {
      if (!video.id) return;

      const card = document.createElement("article");
      card.className = "video-card";

      const link = document.createElement("a");
      link.href = `https://www.youtube.com/watch?v=${encodeURIComponent(video.id)}`;
      link.target = "_blank";
      link.rel = "noopener";

      const img = document.createElement("img");
      img.src = `https://i.ytimg.com/vi/${encodeURIComponent(video.id)}/hqdefault.jpg`;
      img.alt = video.title || "Vídeo RPM Drive";
      img.loading = "lazy";

      const info = document.createElement("div");
      info.className = "video-info";

      const title = document.createElement("h3");
      title.textContent = video.title || "Vídeo RPM Drive";

      const action = document.createElement("a");
      action.href = link.href;
      action.target = "_blank";
      action.rel = "noopener";
      action.textContent = "ASSISTIR VÍDEO ↗";

      link.appendChild(img);
      info.append(title, action);
      card.append(link, info);

      grid.appendChild(card);
    });

  } catch (error) {
    console.error(error);

    grid.innerHTML =
      '<div class="video-empty">Não foi possível carregar os vídeos. <a href="https://www.youtube.com/@RPMDriveCars/videos" target="_blank" rel="noopener" style="color:#e3262e">Acesse nosso canal ↗</a></div>';
  }
}

loadVideos();

// Animações de entrada
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});
