// ===== form.js : 문의 폼 유효성 검사 + Formspree 실제 전송 =====

// ----- 1) 요소 선택 -----
const FORMSPREE_URL = 'https://formspree.io/f/mqpbeaqe';

const contactForm = document.querySelector('#contact-form');
const formResult = document.querySelector('#form-result');
const submitButton = contactForm.querySelector('button[type="submit"]');
const formFields = ['name', 'email', 'message'];

// 이메일 형식 패턴: "글자@글자.글자"
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 상태별로 보여줄 안내 문구
const FORM_MESSAGES = {
  sending: '전송 중입니다...',
  success: '메시지가 정상적으로 전송되었습니다. 감사합니다!',
  error: '전송에 실패했습니다. 잠시 후 다시 시도해 주세요.',
};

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

// ----- 3) 화면 업데이트: 상태(errors, status)를 보고 화면을 맞춘다 -----
const renderForm = () => {
  const { errors, status } = appState.form;

  formFields.forEach((fieldName) => {
    const input = document.querySelector(`#${fieldName}`);
    const errorElement = document.querySelector(`#${fieldName}-error`);
    const hasError = errors[fieldName] !== '';

    errorElement.textContent = errors[fieldName]; // 에러 문구 표시/제거
    input.classList.toggle('invalid', hasError); // 빨간 테두리
    input.setAttribute('aria-invalid', String(hasError));
  });

  // 전송 결과 문구 (idle이면 비움)
  formResult.textContent = FORM_MESSAGES[status] || '';
  formResult.classList.toggle('success', status === 'success');
  formResult.classList.toggle('error', status === 'error');

  // 전송 중에는 버튼을 잠가서 중복 전송을 막는다
  const isSending = status === 'sending';
  submitButton.disabled = isSending;
  submitButton.textContent = isSending ? '전송 중...' : '보내기';
};

// ----- 4) 서버로 보내기 -----
const sendForm = async () => {
  const formData = new FormData(contactForm);

  const response = await fetch(FORMSPREE_URL, {
    method: 'POST',
    body: formData,
    headers: { Accept: 'application/json' },
  });

  // fetch는 400/500이어도 에러를 던지지 않으므로 직접 검사한다
  if (!response.ok) {
    throw new Error(`전송 실패: ${response.status}`);
  }
};

// ----- 5) 이벤트가 일어났을 때 할 일 -----
const handleInput = (event) => {
  const { id, value } = event.target; // 어떤 입력칸인지(id), 입력한 값(value)

  if (!formFields.includes(id)) {
    return;
  }

  // 전송 중이 아닐 때만 안내 문구를 지운다
  if (appState.form.status !== 'sending') {
    appState.form.status = 'idle';
  }

  // 이미 에러가 표시된 칸만 실시간으로 다시 검사한다 (입력 중 계속 에러가 뜨는 것을 막음)
  if (appState.form.errors[id] !== '') {
    appState.form.errors[id] = validateField(id, value);
  }

  renderForm();
};

const handleSubmit = async (event) => {
  event.preventDefault(); // 페이지가 새로고침되는 기본 동작을 막는다

  // 이미 전송 중이면 무시
  if (appState.form.status === 'sending') {
    return;
  }

  const errors = {};
  formFields.forEach((fieldName) => {
    errors[fieldName] = validateField(fieldName, contactForm.elements[fieldName].value);
  });

  appState.form.errors = errors;

  const hasError = Object.values(errors).some((message) => message !== '');

  // 1) 검사에 실패하면 에러만 보여주고 끝낸다
  if (hasError) {
    appState.form.status = 'idle';
    renderForm();

    const firstInvalidField = formFields.find((fieldName) => errors[fieldName] !== '');
    contactForm.elements[firstInvalidField].focus(); // 첫 번째 문제 칸으로 커서 이동
    return;
  }

  // 2) 검사를 통과하면 전송한다: sending -> success 또는 error
  appState.form.status = 'sending';
  renderForm();

  try {
    await sendForm();
    appState.form.status = 'success';
    contactForm.reset(); // 성공했을 때만 입력칸 비우기
  } catch (error) {
    console.error(error);
    appState.form.status = 'error'; // 실패하면 입력 내용은 그대로 둔다
  }

  renderForm();
};

// ----- 6) 이벤트 연결 -----
const initForm = () => {
  contactForm.addEventListener('submit', handleSubmit);
  contactForm.addEventListener('input', handleInput);
};