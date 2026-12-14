const albumContainer = document.getElementById("album-container");
const gallerySection = document.getElementById("photo-gallery");
const galleryTitle = document.getElementById("gallery-title");
const photoContainer = document.getElementById("photo-container");
const backButton = document.getElementById("back-button");
// 取得照片放大視窗的元素
const photoModal = document.getElementById("photo-modal");
const modalImage = document.getElementById("modal-image");
const closeModalButton = document.getElementById("close-modal");
const prevPhotoButton = document.getElementById("prev-photo");
const nextPhotoButton = document.getElementById("next-photo");
const photoCounter = document.getElementById("photo-counter");

let currentPhotos = [];
let currentPhotoIndex = 0;
let currentFilmName = "";

// 顯示目前選中的照片
function showCurrentPhoto() {
  const photo = currentPhotos[currentPhotoIndex];

  modalImage.src = photo.src;
  modalImage.alt = `${currentFilmName} 第 ${currentPhotoIndex + 1} 張照片`;

  photoCounter.textContent =
    `${currentPhotoIndex + 1} / ${currentPhotos.length}`;
}

// 開啟放大視窗
function openPhotoModal(photos, index, filmName) {
  window.junnilyEvent?.("photo_view");
  currentPhotos = photos;
  currentPhotoIndex = index;
  currentFilmName = filmName;

  showCurrentPhoto();

  photoModal.hidden = false;
  document.body.style.overflow = "hidden";
}

// 切換上一張
function showPrevPhoto() {
  currentPhotoIndex =
    (currentPhotoIndex - 1 + currentPhotos.length) % currentPhotos.length;

  showCurrentPhoto();
}

// 切換下一張
function showNextPhoto() {
  currentPhotoIndex =
    (currentPhotoIndex + 1) % currentPhotos.length;

  showCurrentPhoto();
}

// 關閉放大照片
function closePhotoModal() {
  photoModal.hidden = true;
  modalImage.src = "";
  document.body.style.overflow = "";
}

// 點擊 X 關閉
closeModalButton.addEventListener("click", closePhotoModal);
// 點擊按鈕切換照片
prevPhotoButton.addEventListener("click", showPrevPhoto);
nextPhotoButton.addEventListener("click", showNextPhoto);



// 點擊深色背景關閉
photoModal.addEventListener("click", (event) => {
  if (event.target === photoModal) {
    closePhotoModal();
  }
});

// 鍵盤操作：左右切換、Esc 關閉
document.addEventListener("keydown", (event) => {
  if (photoModal.hidden) return;

  if (event.key === "ArrowLeft") {
    showPrevPhoto();
  } else if (event.key === "ArrowRight") {
    showNextPhoto();
  } else if (event.key === "Escape") {
    closePhotoModal();
  }
});

// 顯示所有底片相簿
function renderAlbums() {
  albumContainer.innerHTML = "";

  filmRolls.forEach((film) => {
    const card = document.createElement("button");

    card.className = "album-card";
    card.type = "button";

    const image = document.createElement("img");
    image.src = film.cover;
    image.alt = film.name + " 相簿封面";

    const title = document.createElement("h3");
    title.textContent = film.name;

    const description = document.createElement("p");
    description.textContent = film.date;

    card.append(image, title, description);

    card.addEventListener("click", () => {
     console.log("你點擊了相簿：", film.name);
     openAlbum(film);
    });

    albumContainer.appendChild(card);
  });
}

// 開啟相簿，並為每張照片加入下載按鈕
let activeAlbum;
const filter = document.getElementById("film-filter");
function openAlbum(film, keepFilter = false) {
  if (!keepFilter) window.junnilyEvent?.("album_open");
  activeAlbum = film;
  if (!keepFilter) {
    filter.replaceChildren(new Option("全部底片", ""));
    for (const name of new Set(film.photos.map(p=>p.film).filter(Boolean))) filter.add(new Option(name,name));
  }
  const visiblePhotos = film.photos.filter(p=>!filter.value || p.film===filter.value);
  galleryTitle.textContent = film.name;
  photoContainer.innerHTML = "";

  visiblePhotos.forEach((photo, index) => {
    // 建立照片容器
    const photoCard = document.createElement("div");
    photoCard.className = "photo-card";

    // 建立照片
    const image = document.createElement("img");
    image.src = photo.src;
    image.alt = `${film.name} 第 ${index + 1} 張照片`;
    image.loading = "lazy";
    // 點擊照片時開啟放大視窗
image.addEventListener("click", () => {
  openPhotoModal(visiblePhotos, index, film.name);
});

image.style.cursor = "zoom-in";

    // 建立下載按鈕
    const downloadButton = document.createElement("a");
    downloadButton.className = "download-button";
    downloadButton.href = photo.src;
    downloadButton.download = photo.src.split("/").pop();
    downloadButton.textContent = "↓ Download";

    // 將照片與下載按鈕放進容器
    const filmLabel = document.createElement("p");
    filmLabel.className = "photo-film";
    filmLabel.textContent = photo.film;
    photoCard.append(image, filmLabel, downloadButton);
    photoContainer.appendChild(photoCard);
  });

  document.querySelector(".hero").hidden = true;
  document.getElementById("about").hidden = true;
  document.getElementById("film-guide").hidden = true;
  document.getElementById("albums").hidden = true;
  gallerySection.hidden = false;

  if (!keepFilter) window.scrollTo({ top: 0, behavior: "instant" });
}

// 返回相簿列表
function returnHome() {
  document.querySelector(".hero").hidden = true;
  document.getElementById("about").hidden = true;
  document.getElementById("film-guide").hidden = false;
  gallerySection.hidden = true;
  document.getElementById("albums").hidden = true;

}

backButton.addEventListener("click", () => {
  returnHome();
  document.getElementById("film-guide").scrollIntoView({ behavior: "smooth" });
});

document.querySelectorAll(".navbar a").forEach(link => {
  link.addEventListener("click", event => {
    const target = link.getAttribute("href");
    if (!target.startsWith("#")) return;
    returnHome();
    event.preventDefault();
    if (target === "#") window.scrollTo({ top: 0, behavior: "smooth" });
    else document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
  });
});

// 初始化相簿
// No album list on guide page.


filter.addEventListener("change",()=>{if(activeAlbum)openAlbum(activeAlbum,true)});
document.getElementById("zip-download").addEventListener("click",async()=>{if(!activeAlbum)return;const button=document.getElementById("zip-download");button.disabled=true;try{if(typeof JSZip==="undefined")throw Error("ZIP 套件未載入");const zip=new JSZip();for(const [i,p] of activeAlbum.photos.entries()){const r=await fetch(p.src);if(!r.ok)throw Error("找不到照片："+p.src);zip.file((i+1)+"-"+p.src.split("/").pop(),await r.blob());}const url=URL.createObjectURL(await zip.generateAsync({type:"blob"}));const a=document.createElement("a");a.href=url;a.download="film-roll.zip";a.click();window.junnilyEvent?.("album_download");setTimeout(()=>URL.revokeObjectURL(url),60000);}catch(e){alert(e.message)}finally{button.disabled=false}});
