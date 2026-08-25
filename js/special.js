
// 4. 스페셜 과일 (MD 추천)
fetch("./json/04_special.json")
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById("section-special");
    let html = "";
    data.forEach(item => {
      const freeBadge = item.is_free_shipping ? `<div class="top-badge">무료배송</div>` : "";
      const origPrice = item.original_price ? `<span class="original-price">${item.original_price.toLocaleString()}원</span>` : "";
      const saleBadge = item.is_sale ? `<span class="badge-sale">SALE</span>` : "";

      html += `
        <a href="#" class="card-4">
          <div class="img-box">
            <img src="${item.main_img}" alt="${item.name}">
            ${freeBadge}
          </div>
          <h4 class="item-name">${item.name}</h4>
          <div class="price-wrap">
            <span class="final-price">${Number(item.price).toLocaleString()}원</span>
            ${origPrice}
          </div>
          ${saleBadge}
        </a>
      `;
    });
    container.innerHTML = html;
  }).catch(err => console.log("04번 로드 에러:", err));