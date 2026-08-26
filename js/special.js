// 4. 스페셜 과일 (MD 추천)

// export fetch(...) 형태로 직접 내보낼 수 없음
// fetch 코드를 함수로 감싼 후 그 함수를 export 해야 함

export function loadspecial() {
fetch("./json/04_special.json")
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById("section-special");
    let html = "";
    data.forEach(item => {
      const freeBadge = item.is_free_shipping ? `<div class="top-badge">무료배송</div>` : "";
      const origPrice = item.original_price ? `<span class="original-price">${item.original_price.toLocaleString()}원</span>` : "";
      const saleBadge = item.is_sale ? `<span class="badge-sale">SALE</span>` : "";
//실제 각각의 서브페이지가 완성 된다면 아래 이 코드로 수정한다. json에 이미 id가 있으니 각 id 부여해서 관리
//id 중복이 될 수 있으니 각 서브페이지html이름 중복을 피하거나 id 중복을 피한다.
// <a href="sub0${item.id}.html" target="_self" class="card-4"> 
      html += `
        <a href="sub.html" target="_self" class="card-4">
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
}