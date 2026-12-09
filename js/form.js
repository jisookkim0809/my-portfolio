// ----- 1) 요소 선택 -----
const contactForm = document.querySelector('#contact-form');
const formResult = document.querySelector('#form-result');
const formFields = ['name', 'email', 'message'];

// 이메일 형식 패턴: "글자@글자.글자"
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ----- 2) 검사: 에러 문구를 돌려준다 (문제없으면 빈 문자열) -----
const validateField = (fieldName, value) => {
  const text = value.trim(); // 앞뒤 공백 제거

  if (fieldName === 'name') {
    if (text === '') return '이름을 입력해 주세요.';
    if (text.length < 2) return '이름은 2자 이상 입력해 주세요.';
  }

  if (fieldName === 'email') {
    if (text === '') return '이메일을 입력해 주세요.';
    if (!EMAIL_PATTERN.test(text)) return '올바른 이메일 형식이 아닙니다. (예: name@example.com)';
  }

  if (fieldName === 'message') {
    if (text === '') return '메시지를 입력해 주세요.';
    if (text.length < 10) return '메시지는 10자 이상 입력해 주세요.';
  }

  return '';
};

// ----- 3) 화면 업데이트: 상태(errors, isSuccess)를 보고 화면을 맞춘다 -----
const renderForm = () => {
  const { errors, isSuccess } = appState.form;

  formFields.forEach((fieldName) => {
    const input = document.querySelector(`#${fieldName}`);
    const errorElement = document.querySelector(`#${fieldName}-error`);
    const hasError = errors[fieldName] !== '';

    errorElement.textContent = errors[fieldName];       // 에러 문구 표시/제거
    input.classList.toggle('invalid', hasError);        // 빨간 테두리
    input.setAttribute('aria-invalid', String(hasError));
  });

  formResult.textContent = isSuccess ? '메시지가 정상적으로 전송되었습니다. 감사합니다!' : '';
  formResult.classList.toggle('success', isSuccess);
};

// ----- 4) 이벤트가 일어났을 때 할 일 -----
const handleInput = (event) => {
  const { id, value } = event.target; // 어떤 입력칸인지(id), 입력한 값(value)

  if (!formFields.includes(id)) {
    return;
  }

  appState.form.isSuccess = false;

  // 이미 에러가 표시된 칸만 실시간으로 다시 검사한다 (입력 중 계속 에러가 뜨는 것을 막음)
  if (appState.form.errors[id] !== '') {
    appState.form.errors[id] = validateField(id, value);
  }

  renderForm();
};

const handleSubmit = (event) => {
  event.preventDefault(); // 페이지가 새로고침되는 기본 동작을 막는다

  const errors = {};
  formFields.forEach((fieldName) => {
    errors[fieldName] = validateField(fieldName, contactForm.elements[fieldName].value);
  });

  appState.form.errors = errors;

  const hasError = Object.values(errors).some((message) => message !== '');
  appState.form.isSuccess = !hasError;

  if (!hasError) {
    contactForm.reset(); // 입력칸 비우기
  }

  renderForm();

  // 에러가 있으면 첫 번째 문제 칸으로 커서를 보낸다
  const firstInvalidField = formFields.find((fieldName) => errors[fieldName] !== '');
  if (firstInvalidField) {
    contactForm.elements[firstInvalidField].focus();
  }
};

// ----- 5) 이벤트 연결 -----
const initForm = () => {
  contactForm.addEventListener('submit', handleSubmit);
  contactForm.addEventListener('input', handleInput);
};