// Shared quiz engine — used by all module pages
let quizAnswers = {};
let quizSubmitted = false;

function buildQuiz(questions, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';

  questions.forEach((q, idx) => {
    const isScenario = q.type === 'scenario';
    const div = document.createElement('div');
    div.className = 'question-card';
    div.id = 'qcard-' + q.id;

    const numClass = isScenario ? 'q-num scenario' : 'q-num';
    const topLabel = isScenario
      ? `<div class="scenario-label">${q.label || 'Scenario'}</div>` : '';

    const optionsHtml = q.options.map((opt, oi) => `
      <label class="option-label" id="opt-${q.id}-${oi}" onclick="selectOption('${q.id}', ${oi})">
        <input type="radio" name="${q.id}" value="${oi}">
        <div class="option-marker" id="marker-${q.id}-${oi}">${String.fromCharCode(65+oi)}</div>
        <span>${opt}</span>
      </label>
    `).join('');

    div.innerHTML = `
      <div class="question-header">
        <div class="${numClass}">${isScenario ? '★' : (idx+1)}</div>
        <div style="flex:1">
          ${topLabel}
          <div class="question-text">${q.text}</div>
        </div>
      </div>
      <div class="options-list">${optionsHtml}</div>
      <div class="explanation-box" id="exp-${q.id}" style="display:none"></div>
    `;
    container.appendChild(div);
  });
}

function selectOption(qId, optIdx) {
  if (quizSubmitted) return;
  quizAnswers[qId] = optIdx;

  // Update visual selection
  const q = currentModule.questions.find(q => q.id === qId);
  if (!q) return;
  q.options.forEach((_, oi) => {
    const lbl = document.getElementById(`opt-${qId}-${oi}`);
    const marker = document.getElementById(`marker-${qId}-${oi}`);
    lbl.classList.remove('selected');
    marker.textContent = String.fromCharCode(65+oi);
  });
  const selLbl = document.getElementById(`opt-${qId}-${optIdx}`);
  selLbl.classList.add('selected');
  document.getElementById(`marker-${qId}-${optIdx}`).textContent = '●';

  checkAllAnswered();
}

function checkAllAnswered() {
  const total = currentModule.questions.length;
  const answered = Object.keys(quizAnswers).length;
  const submitBtn = document.getElementById('submit-quiz-btn');
  if (submitBtn) {
    submitBtn.disabled = answered < total;
    if (answered === total) {
      submitBtn.textContent = 'Submit Quiz →';
    } else {
      submitBtn.textContent = `Answer all questions (${answered}/${total})`;
    }
  }
}

function submitQuiz(moduleNum) {
  if (quizSubmitted) return;
  quizSubmitted = true;

  const questions = currentModule.questions;
  let correct = 0;

  questions.forEach(q => {
    const userAns = quizAnswers[q.id];
    const isCorrect = userAns === q.correct;
    if (isCorrect) correct++;

    // Show correct/wrong styles
    q.options.forEach((_, oi) => {
      const lbl = document.getElementById(`opt-${q.id}-${oi}`);
      const marker = document.getElementById(`marker-${q.id}-${oi}`);
      lbl.classList.remove('selected');
      if (oi === q.correct) {
        lbl.classList.add('correct');
        marker.textContent = '✓';
      } else if (oi === userAns && !isCorrect) {
        lbl.classList.add('wrong');
        marker.textContent = '✗';
      }
    });

    // Show explanation
    const expEl = document.getElementById('exp-' + q.id);
    if (expEl) {
      expEl.style.display = 'block';
      if (!isCorrect) expEl.classList.add('explanation-wrong');
      expEl.textContent = q.explanation;
    }
  });

  const score = Math.round((correct / questions.length) * 100);
  const passed = score >= currentModule.passMark;

  // Record result
  const state = recordQuizResult(moduleNum, score, passed);

  // Show result card
  showResult(score, correct, questions.length, passed, moduleNum, state);

  // Disable submit
  document.getElementById('submit-quiz-btn').disabled = true;
}

function showResult(score, correct, total, passed, moduleNum, state) {
  const resultEl = document.getElementById('quiz-result');
  if (!resultEl) return;

  const nextNum = moduleNum + 1;
  const hasNext = nextNum <= 6;
  const nextHref = hasNext ? `module${nextNum}.html` : 'certificate.html';
  const nextLabel = nextNum === 6 ? 'Go to Final Checklist →'
    : nextNum > 6 ? 'View My Certificate →' : `Go to Module ${nextNum} →`;

  resultEl.style.display = 'block';
  resultEl.className = 'result-card ' + (passed ? 'result-pass' : 'result-fail');
  resultEl.innerHTML = `
    <div class="result-score-circle">${score}%</div>
    <div class="result-title">${passed ? '🎉 Passed!' : '😓 Not quite there'}</div>
    <p style="color:var(--gray-500);margin-bottom:1.5rem">
      You got <strong>${correct} of ${total}</strong> correct.
      ${passed
        ? `You need ${currentModule.passMark}% to pass — well done!`
        : `You need ${currentModule.passMark}% to pass. Review the explanations above and try again.`}
    </p>
    <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap">
      ${!passed ? `<button onclick="retryQuiz()" class="btn btn-secondary">↩ Try Again</button>` : ''}
      ${passed && hasNext ? `<a href="${nextHref}" class="btn btn-primary">${nextLabel}</a>` : ''}
      <a href="dashboard.html" class="btn btn-outline">Back to Dashboard</a>
    </div>
  `;
  resultEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function retryQuiz() {
  quizAnswers = {};
  quizSubmitted = false;
  buildQuiz(currentModule.questions, 'quiz-container');
  document.getElementById('quiz-result').style.display = 'none';
  document.getElementById('submit-quiz-btn').disabled = true;
  document.getElementById('submit-quiz-btn').textContent = 'Answer all questions (0/' + currentModule.questions.length + ')';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
