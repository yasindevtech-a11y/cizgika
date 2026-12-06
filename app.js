
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("show");
});

const videoList = document.getElementById("videoList");
const modal = document.getElementById("videoModal");
const frame = document.getElementById("videoFrame");

function showVideo(video) {
  frame.innerHTML = `
    <iframe
      src="https://www.youtube-nocookie.com/embed/${video.id}"
      allowfullscreen
      title="${video.title}">
    </iframe>
  `;

  document.getElementById("videoTitle").textContent =
    video.title;

  modal.classList.add("show");
}

document.getElementById("closeModal").onclick = () => {
  modal.classList.remove("show");
  frame.innerHTML = "";
};

if (window.CIZGIKA_VIDEOS) {
  window.CIZGIKA_VIDEOS.forEach(video => {
    const card = document.createElement("div");
    card.className = "video-card";

    const image = document.createElement("img");
    image.src =
      `https://img.youtube.com/vi/${video.id}/hqdefault.jpg`;
    image.alt = video.title;

    const title = document.createElement("h3");
    title.textContent = video.title;

    card.append(image, title);
    card.onclick = () => showVideo(video);

    videoList.appendChild(card);
  });
}

let installPrompt;

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  installPrompt = event;
  document.getElementById("installBtn").hidden = false;
});

document.getElementById("installBtn").onclick = async () => {
  if (!installPrompt) return;

  installPrompt.prompt();
  await installPrompt.userChoice;

  installPrompt = null;
  document.getElementById("installBtn").hidden = true;
};

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js");
  });
}
