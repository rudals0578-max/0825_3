// [0] 메인 슬라이더
    const bannerImages = [
      "img/00_banner/slide01.png",
      "img/00_banner/slide02.png",
      "img/00_banner/slide03.png",
      "img/00_banner/slide04.png"
    ];

    let currentSlideIdx = 0;
    let slideIntervalTimer = null;

    const bannerImgElement = document.querySelector(".slider-banner-img");
    const dotIndicators = document.querySelectorAll(".slider-dots .dot");

    function changeSlide(index) {
      currentSlideIdx = index;
      
      bannerImgElement.style.opacity = 0;
      
      setTimeout(() => {
        bannerImgElement.src = bannerImages[currentSlideIdx];
        bannerImgElement.style.opacity = 1;
      }, 200);

      dotIndicators.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentSlideIdx);
      });
    }

    function startSliderAutoPlay() {
      slideIntervalTimer = setInterval(() => {
        let nextIndex = (currentSlideIdx + 1) % bannerImages.length;
        changeSlide(nextIndex);
      }, 3500);
    }

    dotIndicators.forEach((dot, idx) => {
      dot.addEventListener("click", () => {
        clearInterval(slideIntervalTimer);
        changeSlide(idx);
        startSliderAutoPlay();
      });
    });

    startSliderAutoPlay();
