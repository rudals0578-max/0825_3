// 3. 선물 기획 세트 (좌1 + 우2)

// export fetch(...) 형태로 직접 내보낼 수 없음
// fetch 코드를 함수로 감싼 후 그 함수를 export 해야 함

export function loadgift() {
fetch("./json/03_gift.json")
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById("section-gift");
    if (!data || data.length === 0) return;

    const mainItem = data[0];
    const subItems = data.slice(1);
    
//실제 각각의 서브페이지가 완성 된다면 아래 이 코드로 수정한다. json에 이미 id가 있으니 각 id 부여해서 관리
//id 중복이 될 수 있으니 각 서브페이지html이름 중복을 피하거나 id 중복을 피한다.
// <a href="sub0${item.id}.html" target="_self" class="gift-sub-card"> 
    let subHtml = "";
    subItems.forEach(item => {
      subHtml += `
        <a href="sub.html" target="_self" class="gift-sub-card">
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

//실제 각각의 서브페이지가 완성 된다면 아래 이 코드로 수정한다. json에 이미 id가 있으니 각 id 부여해서 관리
// <a href="sub0${item.id}.html" target="_self" class="gift-main"> 
    container.innerHTML = `
      <a href="sub.html" target="_self" class="gift-main">
        <img src="${mainItem.main_img}" alt="${mainItem.name}">
      </a>
      <div class="gift-sub-list">
        ${subHtml}
      </div>
    `;
  }).catch(err => console.log("03번 로드 에러:", err));
}
