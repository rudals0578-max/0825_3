// 마우스 호버(onmouseover) 시 메인 이미지 변경
function changeMainImg(src, element) {
  const mainImg = document.getElementById('mainProductImg');
  if (mainImg) {
    mainImg.src = src;
  }

  const thumbs = document.querySelectorAll('.thumb-list .thumb');
  thumbs.forEach(t => t.classList.remove('active'));

  if (element) {
    element.classList.add('active');
  }
}