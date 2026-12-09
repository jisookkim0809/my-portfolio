const TYPING_SPEED = 60; // 글자 하나가 나타나는 간격 (밀리초)

// ----- 1) 요소 선택 -----
const typingText = document.querySelector('#typing-text');

// ----- 2) 글자를 한 글자씩 나타내는 함수 -----
const typeText = (element, text, speed) => {
  let index = 0;
  element.textContent = ''; // 처음엔 비워 둔다

  const typeNextChar = () => {
    index += 1;
    element.textContent = text.slice(0, index); // 앞에서부터 index개 글자만 보여준다

    if (index < text.length) {
      setTimeout(typeNextChar, speed); // speed 뒤에 다음 글자를 보여준다
    }
  };

  typeNextChar();
};

// ----- 3) 시작 -----
const initTyping = () => {
  const fullText = typingText.textContent; // HTML에 적어둔 문장을 그대로 사용

  // 사용자가 "움직임 줄이기"를 설정했다면 효과 없이 바로 보여준다
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    return;
  }

  typeText(typingText, fullText, TYPING_SPEED);
};
