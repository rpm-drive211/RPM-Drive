const SOCIALS = {
  youtube: "https://www.youtube.com/@RPMDriveCars",
  instagram: "https://www.instagram.com/rpm_drive211/",
  tiktok: "https://www.tiktok.com/@rpm.drive.cars"
};

document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Abrir menu");
      });
    });
  }

  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();

  loadVideos();
});

async function loadVideos() {
  const grid = document.getElementById("video-grid");
  if (!grid) return;

  try {
    const response = await fetch("videos.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Não foi possível carregar videos.json");

    const data = await response.json();
    const videos = Array.isArray(data.videos) ? data.videos : [];

    if (videos.length === 0) {
      grid.innerHTML = `
        <p class="empty-message">
          Em breve, novos conteúdos por aqui. Enquanto isso,
          <a href="${SOCIALS.youtube}" target="_blank" rel="noopener noreferrer"><strong>inscreva-se no YouTube do RPM Drive ↗</strong></a>.
        </p>`;
      return;
    }

    grid.innerHTML = videos.map(video => {
      const id = escapeHTML(video.id || "");
      const title = escapeHTML(video.title || "Assista ao conteúdo");
      const category = escapeHTML(video.category || "RPM DRIVE");
      const url = video.url || (id ? `https://www.youtube.com/watch?v=${encodeURIComponent(id)}` : SOCIALS.youtube);
      const thumbnail = video.thumbnail || (id ? `https://img.youtube.com/vi/${encodeURIComponent(id)}/hqdefault.jpg` : "");
      return `
        <a class="video-card" href="${escapeAttribute(url)}" target="_blank" rel="noopener noreferrer">
          <div class="video-thumb">
            ${thumbnail ? `<img src="${escapeAttribute(thumbnail)}" alt="" loading="lazy">` : ""}
            <span class="play-icon" aria-hidden="true">▶</span>
          </div>
          <div class="video-copy">
            <small>${category}</small>
            <h3>${title}</h3>
          </div>
        </a>`;
    }).join("");
  } catch (error) {
    console.error(error);
    grid.innerHTML = `
      <p class="empty-message">
        Não foi possível carregar a lista de vídeos agora.
        <a href="${SOCIALS.youtube}" target="_blank" rel="noopener noreferrer"><strong>Acesse o canal no YouTube ↗</strong></a>.
      </p>`;
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}
function escapeAttribute(value) {
  return escapeHTML(value).replace(/`/g, "&#96;");
}
