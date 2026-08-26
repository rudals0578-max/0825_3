// 1. 프리미엄 과일 선물

// export fetch(...) 형태로 직접 내보낼 수 없음
// fetch 코드를 함수로 감싼 후 그 함수를 export 해야 함

export function loadpremium() {
fetch("./json/01_premium.json")
  .then(res => res.json())
  .then(data => {

    const container =
      document.getElementById("section-premium");

    const prevBtn =
      document.getElementById("premium-prev");

    const nextBtn =
      document.getElementById("premium-next");


    // ----------설정---------------

    // 한 번에 보여줄 상품 개수
    const itemsPerPage = 4;

    // 현재 위치
    let currentPage = 0;

    // 자동 슬라이드 시간
    // 3000 = 3초
    const slideTime = 3000;

    let autoSlide;

    // ---------상품 HTML 만들기----------------

    let html = "";

    data.forEach(item => {

      const topBadge = item.badge_red
        ? `<div class="top-badge red">
            ${item.badge_red}
          </div>`
        : "";

      const origPrice = item.original_price
        ? `<div class="original-price">
            ${Number(item.original_price).toLocaleString()}원
          </div>`
        : "";

      const discount = item.discount_rate
        ? `<span class="discount-rate">
            ${item.discount_rate}%
          </span>`
        : "";

      const saleBadge = item.is_sale
        ? `<span class="badge-sale">SALE</span>`
        : "";

//실제 각각의 서브페이지가 완성 된다면 아래 이 코드로 수정한다. json에 이미 id가 있으니 각 id 부여해서 관리
// <a href="sub0${item.id}.html" target="_self" class="card-4"> 

      html += `
        <a href="sub.html" target="_self" class="card-4">

          <div class="img-box">
            <img
              src="${item.main_img}"
              data-main="${item.main_img}"
              data-hover="${item.hover_img}"
              alt="${item.name}"
              class="product-img"
            >

            ${topBadge}

          </div>

          <h4 class="item-name">
            ${item.name}
          </h4>

          ${origPrice}

          <div class="price-wrap">

            ${discount}

            <span class="final-price">
              ${Number(item.price).toLocaleString()}원
            </span>

          </div>

          ${saleBadge}

        </a>
      `;

    });

    // ---------상품 8개 출력----------------

    container.innerHTML = html;

    // --------hover 이미지-----------------

    const productImages =
      container.querySelectorAll(".product-img");

    productImages.forEach(img => {

      // 마우스 올림
      img.addEventListener("mouseenter", () => {

        img.src = img.dataset.hover;

      });

      // 마우스 뗌
      img.addEventListener("mouseleave", () => {

        img.src = img.dataset.main;

      });

    });

    // ---------상품 이미지 미리 로딩----------------

    data.forEach(item => {

      if (item.hover_img) {

        const preload = new Image();

        preload.src = item.hover_img;

      }

    });

    // ---------슬라이드 이동----------------

    function moveSlide() {

      // 상품 하나의 너비
      const track =
        document.getElementById("section-premium");

      const card =
        track.querySelector(".card-4");


      // 카드가 없으면 종료
      if (!card) return;


      // 카드 너비 + gap
      const cardWidth =
        card.offsetWidth + 20;

      // 현재 페이지에 따른 이동 거리
      const moveX =
        currentPage * cardWidth * itemsPerPage;


      track.style.transform =
        `translateX(-${moveX}px)`;

    }

    // ---------- 다음 슬라이드---------------

    function nextSlide() {

      // 1~4 → 5~8
      if (currentPage < 1) {

        currentPage++;

      } else {

        // 5~8 → 다시 1~4
        currentPage = 0;

      }

      moveSlide();

    }

    // -------이전 슬라이드------------------

    function prevSlide() {

      if (currentPage > 0) {

        currentPage--;

      } else {

        currentPage = 1;

      }


      moveSlide();

    }

    // ---------자동 슬라이드----------------


    function startAutoSlide() {

      autoSlide = setInterval(() => {

        nextSlide();

      }, slideTime);

    }

    // --------오른쪽 버튼-----------------


    nextBtn.addEventListener("click", () => {

      nextSlide();

      // 자동 슬라이드 다시 시작
      clearInterval(autoSlide);

      startAutoSlide();

    });

    // --------왼쪽 버튼-----------------


    prevBtn.addEventListener("click", () => {

      prevSlide();

      // 자동 슬라이드 다시 시작
      clearInterval(autoSlide);

      startAutoSlide();

    });

    // ---------처음 실행----------------


    moveSlide();

    startAutoSlide();

  })
  .catch(err =>
    console.log("01번 로드 에러:", err)
  );
}