// 1. 프리미엄 과일 선물
fetch("./json/01_premium.json")
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById("section-premium");
    let html = "";
    data.forEach(item => {
      const topBadge = item.badge_red ? `<div class="top-badge red">${item.badge_red}</div>` : "";
      const origPrice = item.original_price ? `<div class="original-price">${item.original_price.toLocaleString()}원</div>` : "";
      const discount = item.discount_rate ? `<span class="discount-rate">${item.discount_rate}%</span>` : "";
      const saleBadge = item.is_sale ? `<span class="badge-sale">SALE</span>` : "";

      html += `
        <a href="#" class="card-4">
          <div class="img-box">
            <img src="${item.main_img}" alt="${item.name}">
            ${topBadge}
          </div>
          <h4 class="item-name">${item.name}</h4>
          ${origPrice}
          <div class="price-wrap">
            ${discount}
            <span class="final-price">${Number(item.price).toLocaleString()}원</span>
          </div>
          ${saleBadge}
        </a>
      `;
    });
    container.innerHTML = html;
  }).catch(err => console.log("01번 로드 에러:", err));
