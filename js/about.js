document.addEventListener("DOMContentLoaded", () => {
  const hobbyData = {
    reading: {
      images: ["pic/hariporter.jpg", "pic/sofiworld.jpg", "pic/whitewolk.jpg"],
      text: "我特別喜歡推理恐怖與奇幻類小說，身臨其境的感覺很讓人興奮。"
    },
    movies: {
      images: ["pic/螳螂.jpg", "pic/寄生上流.jpg", "pic/鬼滅.jpg", "pic/排球少年.jpg"],
      text: "喜歡看懸疑與心理類電影，同時也很喜看看動漫。"
    },
    photography: {
      images: ["pic/01.jpg", "pic/02.jpg", "pic/03.jpg","pic/04.jpg"],
      text: "拍照讓我能記錄生活裡那些不經意的光影。"
    },
    music: {
      images: ["pic/火星人.jpg", "pic/charlie.jpg","pic/taylor.jpg"],
      text: "主要聽英文歌，喜歡的歌手有火星人、泰勒斯跟斷眉"
    }
  };

  const hobbyItems = document.querySelectorAll(".about-hobbies li");
  const hobbyDetail = document.getElementById("hobbyDetail");
  let slideshowInterval;

  hobbyItems.forEach(item => {
    item.addEventListener("mouseenter", () => {
      const hobby = item.getAttribute("data-hobby");
      const data = hobbyData[hobby];
      const images = data.images;
      const text = data.text;

      // 清除舊內容與計時器
      hobbyDetail.innerHTML = "";
      clearInterval(slideshowInterval);

      // 建立輪播容器
      const slideshow = document.createElement("div");
      slideshow.classList.add("hobby-slideshow");

      images.forEach((src, index) => {
        const img = document.createElement("img");
        img.src = src;
        if (index === 0) img.classList.add("active");
        slideshow.appendChild(img);
      });

      // 建立文字介紹
      const caption = document.createElement("p");
      caption.classList.add("hobby-text");
      caption.textContent = text;

      // 組合
      hobbyDetail.appendChild(slideshow);
      hobbyDetail.appendChild(caption);

      // 啟動輪播
      let current = 0;
      const imgElements = slideshow.querySelectorAll("img");
      slideshowInterval = setInterval(() => {
        imgElements[current].classList.remove("active");
        current = (current + 1) % imgElements.length;
        imgElements[current].classList.add("active");
      }, 1200);
    });

    item.addEventListener("mouseleave", () => {
      clearInterval(slideshowInterval);
    });
  });
});
