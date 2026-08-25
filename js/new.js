// 2. 새로 들어온 제철 먹거리
fetch("./json/02_new.json")
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById("section-new");
    let html = "";
    data.forEach(item => {
      const discount = item.discount_rate ? `<span class="discount-rate">${item.discount_rate}%</span>` : "";
      const origPrice = item.original_price ? `<span class="original-price">${item.original_price.toLocaleString()}원</span>` : "";
      const bottomBanner = item.banner_text ? `<div class="bottom-banner">${item.banner_text}</div>` : "";
      const topBadge = item.badge_blue ? `<div class="top-badge">${item.badge_blue}</div>` : "";
      const saleBadge = item.is_sale ? `<span class="badge-sale">SALE</span>` : "";
      const soldOut = item.is_soldout ? `<div class="soldout-txt">일시품절</div>` : "";

      html += `
        <a href="#" class="card-4">
          <div class="img-box">
            <img src="${item.main_img}" alt="${item.name}">
            ${topBadge}
            ${bottomBanner}
          </div>
          <h4 class="item-name">${item.name}</h4>
          ${origPrice ? `<div>${origPrice}</div>` : ''}
          <div class="price-wrap">
            ${discount}
            <span class="final-price">${Number(item.price).toLocaleString()}원</span>
          </div>
          ${saleBadge}
          ${soldOut}
        </a>
      `;
    });
    container.innerHTML = html;
  }).catch(err => console.log("02번 로드 에러:", err));
