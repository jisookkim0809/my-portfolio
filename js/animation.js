const REVEAL_THRESHOLD = 0.2; // 요소가 20% 이상 보이면 나타남 (README에도 적습니다)

// ----- 1) 나타낼 요소 선택 -----
const revealElements = document.querySelectorAll('.reveal');

// ----- 2) 화면에 보이는지 감시 결과를 받았을 때 할 일 -----
const handleIntersect = (entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible'); // 나타나게 한다
      observer.unobserve(entry.target);      // 한 번 나타난 요소는 더 이상 감시하지 않는다
    }
  });
};

// ----- 3) 시작 -----
const initAnimation = () => {
  document.documentElement.classList.add('js-enabled'); // JS가 동작할 때만 애니메이션 적용
  const observer = new IntersectionObserver(handleIntersect, { threshold: REVEAL_THRESHOLD });
  revealElements.forEach((element) => observer.observe(element));
};