
document.addEventListener("DOMContentLoaded", function () {

  // MENU MOBILE
  const menuButton = document.getElementById("menu-button");
  const navigation = document.getElementById("navigation");

  if (menuButton && navigation) {

    menuButton.addEventListener("click", function () {

      navigation.classList.toggle("open");

      const opened = navigation.classList.contains("open");

      menuButton.setAttribute("aria-expanded", opened);

      menuButton.textContent = opened ? "✕" : "☰";

    });

    // Fecha o menu depois de clicar em um link
    navigation.querySelectorAll("a").forEach(function (link) {

      link.addEventListener("click", function () {

        navigation.classList.remove("open");

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.textContent = "☰";

      });

    });

  }


  // ANO AUTOMÁTICO NO RODAPÉ
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // CARREGAR VÍDEOS
  loadVideos();

});


async function loadVideos() {

  const container = document.getElementById("video-list");

  if (!container) return;

  try {

    const response = await fetch("./videos.json", {
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error("Erro ao carregar videos.json");
    }

    const data = await response.json();

    const videos = Array.isArray(data.videos)
      ? data.videos
      : [];

    if (videos.length === 0) {

      container.innerHTML = `
        <p class="empty">
          Em breve, novos vídeos do RPM Drive!
          Acompanhe nossas redes sociais.
        </p>
      `;

      return;

    }

    container.innerHTML = "";

    videos.forEach(function (video) {

      if (!video.id) return;

      const videoId = encodeURIComponent(video.id);

      const title = escapeHTML(
        video.title || "Vídeo do RPM Drive"
      );

      const category = escapeHTML(
        video.category || "RPM DRIVE"
      );

      const videoUrl =
        "https://www.youtube.com/watch?v=" + videoId;

      const thumbnail =
        "https://img.youtube.com/vi/" +
        videoId +
        "/hqdefault.jpg";

      const card = document.createElement("a");

      card.className = "video-card";

      card.href = videoUrl;

      card.target = "_blank";

      card.rel = "noopener noreferrer";

      card.innerHTML = `
        <img
          class="video-image"
          src="${thumbnail}"
          alt="${title}"
          loading="lazy">

        <div class="video-info">

          <small>${category}</small>

          <h3>${title}</h3>

        </div>
      `;

      container.appendChild(card);

    });

    if (container.children.length === 0) {
      container.innerHTML = `
        <p class="empty">
          Ainda não existem vídeos cadastrados.
        </p>
      `;
    }

  } catch (error) {

    console.error("Erro:", error);

    container.innerHTML = `
      <p class="empty">
        Não foi possível carregar os vídeos.
        Visite nosso canal no YouTube!
      </p>
    `;

  }

}


// PROTEÇÃO DE TEXTO
function escapeHTML(text) {

  return String(text).replace(/[&<>"']/g, function (char) {

    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };

    return entities[char];

  });

}
