
document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // MENU MOBILE
  // =====================================

  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  if (menuToggle && nav) {

    menuToggle.addEventListener("click", () => {

      const isOpen = nav.classList.toggle("open");

      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Fechar menu" : "Abrir menu"
      );

    });

    nav.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        nav.classList.remove("open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu");

      });

    });

    document.addEventListener("keydown", event => {

      if (event.key === "Escape") {
        nav.classList.remove("open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      }

    });

  }


  // =====================================
  // HEADER AO ROLAR
  // =====================================

  const header = document.getElementById("header");

  function updateHeader() {

    if (!header) return;

    if (window.scrollY > 40) {
      header.style.background = "rgba(5,5,5,.97)";
    } else {
      header.style.background = "rgba(8,8,8,.88)";
    }

  }

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  updateHeader();


  // =====================================
  // ANIMAÇÕES DAS SEÇÕES
  // =====================================

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("active");
          revealObserver.unobserve(entry.target);

        }

      });

    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  } else {

    revealElements.forEach(element => {
      element.classList.add("active");
    });

  }


  // =====================================
  // ANO AUTOMÁTICO
  // =====================================

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // =====================================
  // YOUTUBE / VIDEOS.JSON
  // =====================================

  const videoFrame = document.getElementById("videoFrame");
  const videoTitle = document.getElementById("videoTitle");
  const videoCategory = document.getElementById("videoCategory");
  const videoList = document.getElementById("videoList");

  const fallbackVideo = {
    id: "-EsM6Uw0JMs",
    title: "RPM Drive - Volkswagen Jetta 2.0 TSI",
    category: "PROJETO AUTOMOTIVO"
  };


  function showVideo(video, buttons = []) {

    if (!videoFrame || !video) return;

    // Aceita apenas IDs válidos do YouTube.
    const validId = /^[a-zA-Z0-9_-]{11}$/.test(video.id);

    if (!validId) return;

    const iframe = document.createElement("iframe");

    iframe.src =
      "https://www.youtube.com/embed/" +
      encodeURIComponent(video.id);

    iframe.title = video.title || "RPM DRIVE - YouTube";

    iframe.loading = "lazy";

    iframe.referrerPolicy = "strict-origin-when-cross-origin";

    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

    iframe.allowFullscreen = true;

    videoFrame.replaceChildren(iframe);

    if (videoTitle) {
      videoTitle.textContent = video.title || "RPM DRIVE";
    }

    if (videoCategory) {
      videoCategory.textContent =
        video.category || "PROJETO AUTOMOTIVO";
    }

    buttons.forEach(button => {

      button.classList.toggle(
        "active",
        button.dataset.videoId === video.id
      );

    });

  }


  function renderVideoList(videos) {

    if (!videoList) return;

    videoList.replaceChildren();

    if (videos.length <= 1) return;

    videos.forEach(video => {

      if (!/^[a-zA-Z0-9_-]{11}$/.test(video.id)) return;

      const button = document.createElement("button");

      button.type = "button";
      button.className = "video-item";
      button.dataset.videoId = video.id;

      const title = document.createElement("strong");
      title.textContent = video.title || "Vídeo RPM DRIVE";

      const category = document.createElement("span");
      category.textContent = video.category || "AUTOMOTIVE";

      button.append(title, category);

      button.addEventListener("click", () => {

        showVideo(video, videoList.querySelectorAll(".video-item"));

      });

      videoList.appendChild(button);

    });

  }


  async function loadVideos() {

    if (!videoFrame) return;

    try {

      const response = await fetch("videos.json", {
        cache: "no-cache"
      });

      if (!response.ok) {
        throw new Error("Não foi possível carregar videos.json");
      }

      const data = await response.json();

      const videos = Array.isArray(data.videos)
        ? data.videos.filter(video =>
            video &&
            typeof video.id === "string" &&
            /^[a-zA-Z0-9_-]{11}$/.test(video.id)
          )
        : [];

      const finalVideos = videos.length
        ? videos
        : [fallbackVideo];

      renderVideoList(finalVideos);
      showVideo(finalVideos[0], videoList?.querySelectorAll(".video-item") || []);

    } catch (error) {

      console.error("Erro ao carregar vídeos:", error);

      // O vídeo principal continua disponível mesmo
      // se o arquivo JSON não puder ser carregado.
      showVideo(fallbackVideo);

    }

  }

  loadVideos();


  // =====================================
  // ANO E NAVEGAÇÃO
  // =====================================

  document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    });

  });

});
