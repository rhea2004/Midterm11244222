// ======== Coverflow 切換效果 ======== //

const works = [
  {
    img: "pic/銀髮.png",
    title: "VR 銀髮族互動活動",
    desc: "大一｜使用 VR 互動設計，協助銀髮族體驗科技。"
  },
  {
    img: "pic/資料庫.png",
    title: "圖書館管理系統",
    desc: "大二｜資料庫期末專題，使用 MySQL 與 PHP 製作。"
  },
  {
    img: "pic/n8n.jpg",
    title: "城市通微服務 - n8n",
    desc: "2025｜參加台北秋季程式設計節，使用 n8n 製作流程自動化。"
  }
];

let index = 0;

const items = document.querySelectorAll(".coverflow-item");
const infoTitle = document.getElementById("workTitle");
const infoDesc = document.getElementById("workDesc");

function updateWork(direction) {
  const activeImg = items[1].querySelector("img");

  // 移除舊動畫 class
  activeImg.classList.remove(
    "animate-out-left",
    "animate-in-right",
    "animate-out-right",
    "animate-in-left"
  );

  // 出場動畫
  if (direction === "next") {
    activeImg.classList.add("animate-out-left");
  } else {
    activeImg.classList.add("animate-out-right");
  }

  // 換圖（等動畫跑完）
  setTimeout(() => {
    index = (direction === "next")
      ? (index + 1) % works.length
      : (index - 1 + works.length) % works.length;

    // 更新圖片
    items[1].querySelector("img").src = works[index].img;
    items[0].querySelector("img").src = works[(index - 1 + works.length) % works.length].img;
    items[2].querySelector("img").src = works[(index + 1) % works.length].img;

    // 更新文字
    infoTitle.textContent = works[index].title;
    infoDesc.textContent = works[index].desc;

    const newImg = items[1].querySelector("img");

    // 進場動畫
    if (direction === "next") {
      newImg.classList.add("animate-in-right");
    } else {
      newImg.classList.add("animate-in-left");
    }

  }, 450);
}

document.getElementById("nextWork").addEventListener("click", () => updateWork("next"));
document.getElementById("prevWork").addEventListener("click", () => updateWork("prev"));
