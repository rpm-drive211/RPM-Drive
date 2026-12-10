document.getElementById("year").textContent = new Date().getFullYear();

const grid = document.getElementById("video-grid");

async function loadVideos() {
  try {
    const response = await fetch("videos.json");
    if (!response.ok) throw new Error("Não foi possível carregar vídeos.");

    const videos = await response.json();
    grid.innerHTML = "";

    if (!videos.length) {
      grid.innerHTML = '<div class="video-empty">Em breve, novos vídeos do RPM Drive!</div>';
      return;
    }

    videos.forEach(video => {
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
      title.textContent = video.title || "Assista ao vídeo";

      const action = document.createElement("a");
      action.href = link.href;
      action.target = "_blank";
      action.rel = "noopener";
      action.textContent = "ASSISTIR NO YOUTUBE ↗";

      link.append(img);
      info.append(title, action);
      card.append(link, info);
      grid.append(card);
    });
  } catch (error) {
    grid.innerHTML = '<div class="video-empty">Confira os vídeos diretamente no <a style="color:#e3262e" href="https://www.youtube.com/@RPMDriveCars/videos">canal RPM Drive ↗</a></div>';
    console.error(error);
  }
}

loadVideos();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
