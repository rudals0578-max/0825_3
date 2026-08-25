// 3. 선물 기획 세트 (좌1 + 우2)
fetch("./json/03_gift.json")
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById("section-gift");
    if (!data || data.length === 0) return;

    const mainItem = data[0];
    const subItems = data.slice(1);

    let subHtml = "";
    subItems.forEach(item => {
      subHtml += `
        <a href="#" class="gift-sub-card">
          <div class="img-box">
            <img src="${item.main_img}" alt="${item.name}">
          </div>
          <div class="info-box">
            <h4>${item.name}</h4>
            <h5>${Number(item.price).toLocaleString()}원</h5>
          </div>
        </a>
      `;
    });

    container.innerHTML = `
      <a href="#" class="gift-main">
        <img src="${mainItem.main_img}" alt="${mainItem.name}">
      </a>
      <div class="gift-sub-list">
        ${subHtml}
      </div>
    `;
  }).catch(err => console.log("03번 로드 에러:", err));
