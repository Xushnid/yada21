(function () {
  const LETTERS = ['A', 'B', 'C', 'D'];

  function $(id) {
    return document.getElementById(id);
  }

  function create(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function shuffle(items) {
    const array = [...items];
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  function sample(items, count) {
    return shuffle(items).slice(0, Math.min(count, items.length));
  }

  function withFixedOptions(questions) {
    return questions.map((question) => ({
      ...question,
      fixedOptions: shuffle(question.options),
    }));
  }

  function setScreen(activeId) {
    document.querySelectorAll('.screen').forEach((screen) => {
      screen.classList.toggle('active', screen.id === activeId);
    });
    window.scrollTo(0, 0);
  }

  function setHeaderTitle(title) {
    const headerTitle = $('header-title');
    if (headerTitle) headerTitle.textContent = title || '';
  }

  function setHeaderBackVisible(isVisible) {
    const button = $('header-back');
    if (button) button.hidden = !isVisible;
  }

  function buildButton(text, className, onClick) {
    const button = create('button', className, text);
    button.type = 'button';
    button.addEventListener('click', onClick);
    return button;
  }

  function buildOption(text, onClick) {
    return buildButton(text, 'option-btn', onClick);
  }

  function showDialog({ title, message, confirmText = 'OK', cancelText = '', danger = false }) {
    return new Promise((resolve) => {
      const overlay = create('div', 'dialog-overlay active');
      const box = create('div', 'dialog-box');
      const actions = create('div', 'dialog-actions');

      box.setAttribute('role', 'dialog');
      box.setAttribute('aria-modal', 'true');

      if (title) box.appendChild(create('h3', 'dialog-title', title));
      box.appendChild(create('p', 'dialog-message', message));

      const close = (result) => {
        document.removeEventListener('keydown', onKeyDown);
        overlay.remove();
        resolve(result);
      };

      const onKeyDown = (event) => {
        if (event.key === 'Escape') close(false);
        if (event.key === 'Enter' && !cancelText) close(true);
      };

      if (cancelText) {
        actions.appendChild(buildButton(cancelText, 'btn btn-secondary dialog-btn', () => close(false)));
      }

      actions.appendChild(
        buildButton(
          confirmText,
          `btn ${danger ? 'btn-danger' : 'btn-primary'} dialog-btn`,
          () => close(true)
        )
      );

      box.appendChild(actions);
      overlay.appendChild(box);
      document.body.appendChild(overlay);
      document.addEventListener('keydown', onKeyDown);

      const primaryButton = actions.querySelector('.btn-primary, .btn-danger');
      if (primaryButton) primaryButton.focus();
    });
  }

  function showAlert(message, title = 'Xabar') {
    return showDialog({
      title,
      message,
      confirmText: 'Tushunarli',
    });
  }

  function showConfirm(message, title = 'Tasdiqlash', danger = false) {
    return showDialog({
      title,
      message,
      confirmText: 'Ha',
      cancelText: 'Bekor qilish',
      danger,
    });
  }

  function buildResults(container, questions, answers) {
    container.textContent = '';
    let correctCount = 0;

    questions.forEach((question, index) => {
      const userAnswer = answers[index];
      const isSkipped = userAnswer === undefined;
      const isCorrect = userAnswer === question.answer;
      if (isCorrect) correctCount++;

      const item = create('article', 'result-item');
      if (isSkipped) item.classList.add('skipped');

      if (isSkipped) {
        item.appendChild(create('span', 'skipped-label', 'Belgilanmagan'));
      }

      item.appendChild(create('h3', 'result-question', `${index + 1}. ${question.question}`));

      question.fixedOptions.forEach((option) => {
        const optionEl = create('div', 'res-opt', option);
        if (option === question.answer) {
          optionEl.classList.add('is-correct');
          optionEl.textContent = `${option} (to'g'ri)`;
        } else if (option === userAnswer) {
          optionEl.classList.add('user-wrong');
        }
        item.appendChild(optionEl);
      });

      container.appendChild(item);
    });

    return correctCount;
  }

  class ExamRunner {
    constructor({ title, label, questions, onExit }) {
      this.title = title;
      this.label = label;
      this.questions = withFixedOptions(questions);
      this.answers = {};
      this.currentIndex = 0;
      this.onExit = onExit;
    }

    async start() {
      if (this.questions.length === 0) {
        await showAlert('Test bazasi bo\'sh.');
        return;
      }

      setHeaderTitle(this.title);
      this.renderQuestion();
      setScreen('exam-screen');
    }

    renderQuestion() {
      const question = this.questions[this.currentIndex];
      const savedAnswer = this.answers[this.currentIndex];

      $('exam-counter').textContent = `Savol ${this.currentIndex + 1} / ${this.questions.length}`;
      $('exam-label').textContent = this.label;
      $('exam-question-text').textContent = question.question;

      const options = $('exam-options');
      options.textContent = '';

      question.fixedOptions.forEach((option) => {
        const button = buildOption(option, () => this.selectAnswer(option));
        if (savedAnswer === option) button.classList.add('selected');
        options.appendChild(button);
      });

      this.renderGrid();
    }

    renderGrid() {
      const grid = $('exam-grid');
      grid.textContent = '';

      this.questions.forEach((_, index) => {
        const button = buildButton(String(index + 1), 'grid-item', () => {
          this.currentIndex = index;
          this.renderQuestion();
        });

        if (this.answers[index] !== undefined) button.classList.add('answered');
        if (index === this.currentIndex) button.classList.add('active');

        grid.appendChild(button);
      });
    }

    selectAnswer(option) {
      this.answers[this.currentIndex] = option;
      this.renderQuestion();
    }

    next() {
      if (this.currentIndex < this.questions.length - 1) {
        this.currentIndex++;
        this.renderQuestion();
      }
    }

    prev() {
      if (this.currentIndex > 0) {
        this.currentIndex--;
        this.renderQuestion();
      }
    }

    async finish() {
      const total = this.questions.length;
      const answered = Object.keys(this.answers).length;
      const message =
        answered < total
          ? `Siz ${total} ta savoldan faqat ${answered} tasiga javob berdingiz.\n\nTestni yakunlaysizmi?`
          : 'Testni yakunlab, natijani ko\'rasizmi?';

      const shouldFinish = await showConfirm(message, 'Testni yakunlash', true);
      if (!shouldFinish) return;

      const correctCount = buildResults($('detailed-results'), this.questions, this.answers);
      $('res-score').textContent = correctCount;
      $('res-total').textContent = total;
      $('res-percent').textContent = `${Math.round((correctCount / total) * 100)}%`;

      setHeaderTitle('Natija');
      setScreen('result-screen');
    }

    exit() {
      if (typeof this.onExit === 'function') this.onExit();
    }
  }

  class SubjectApp {
    constructor(config) {
      this.subjectName = config.subjectName;
      this.data = config.data || [];
      this.homeUrl = config.homeUrl || '../index.html';
      this.studyIndex = 0;
      this.studyProgress = {};
      this.studyOptionOrders = {};
      this.currentExam = null;
    }

    init() {
      $('brand').addEventListener('click', () => this.goHome());
      $('header-back').addEventListener('click', () => this.showHome());
      $('back-home').addEventListener('click', () => this.goHome());
      $('start-study').addEventListener('click', () => this.startStudy());
      $('choose-exam').addEventListener('click', () => this.showCountModal());
      $('study-prev').addEventListener('click', () => this.studyPrev());
      $('study-next').addEventListener('click', () => this.studyNext());
      $('exam-prev').addEventListener('click', () => this.currentExam?.prev());
      $('exam-next').addEventListener('click', () => this.currentExam?.next());
      $('exam-finish').addEventListener('click', () => this.currentExam?.finish());
      $('result-home').addEventListener('click', () => this.showHome());
      $('modal-cancel').addEventListener('click', () => this.hideCountModal());

      document.querySelectorAll('[data-count]').forEach((button) => {
        button.addEventListener('click', () => this.startExam(Number(button.dataset.count)));
      });

      document.title = this.subjectName;
      $('subject-title').textContent = this.subjectName;
      setHeaderTitle(this.subjectName);
      this.showHome();
    }

    showHome() {
      this.currentExam = null;
      setHeaderBackVisible(false);
      setHeaderTitle(this.subjectName);
      setScreen('home-screen');
    }

    async goHome() {
      if ($('home-screen').classList.contains('active')) {
        window.location.href = this.homeUrl;
        return;
      }

      const shouldLeave = await showConfirm(
        'Asosiy sahifaga qaytilsinmi? Joriy jarayon bekor qilinadi.',
        'Rejimdan chiqish'
      );
      if (shouldLeave) {
        this.showHome();
      }
    }

    async startStudy() {
      if (this.data.length === 0) {
        await showAlert('Test bazasi bo\'sh.');
        return;
      }
      this.studyIndex = 0;
      this.studyProgress = {};
      this.studyOptionOrders = {};
      setHeaderTitle(this.subjectName);
      setHeaderBackVisible(true);
      setScreen('study-screen');
      this.renderStudyQuestion();
    }

    renderStudyQuestion() {
      const question = this.data[this.studyIndex];
      const progress = this.studyProgress[this.studyIndex] || {
        selected: [],
        completed: false,
      };
      if (!this.studyOptionOrders[this.studyIndex]) {
        this.studyOptionOrders[this.studyIndex] = shuffle(question.options);
      }

      $('study-counter').textContent = `Savol ${this.studyIndex + 1} / ${this.data.length}`;
      $('study-question-text').textContent = question.question;

      const options = $('study-options');
      options.textContent = '';
      $('study-next').disabled = !progress.completed;

      this.studyOptionOrders[this.studyIndex].forEach((option) => {
        const button = buildOption(option, () => this.checkStudyAnswer(option, question.answer));

        if (progress.selected.includes(option) && option !== question.answer) {
          button.classList.add('wrong');
        }

        if (progress.completed && option === question.answer) {
          button.classList.add('correct');
        }

        if (progress.completed) {
          button.disabled = true;
        }

        options.appendChild(button);
      });
    }

    checkStudyAnswer(selected, correct) {
      const progress = this.studyProgress[this.studyIndex] || {
        selected: [],
        completed: false,
      };

      if (!progress.selected.includes(selected)) {
        progress.selected.push(selected);
      }

      if (selected === correct) {
        progress.completed = true;
      }

      this.studyProgress[this.studyIndex] = progress;

      const buttons = [...document.querySelectorAll('#study-options .option-btn')];
      if (progress.completed && selected !== correct) return;

      buttons.forEach((button) => {
        if (button.textContent === selected && selected !== correct) {
          button.classList.add('wrong');
        }

        if (button.textContent === correct && selected === correct) {
          button.classList.add('correct');
        }
      });

      if (selected === correct) {
        buttons.forEach((button) => {
          button.disabled = true;
        });
        $('study-next').disabled = false;
      }
    }

    async studyNext() {
      if (this.studyIndex < this.data.length - 1) {
        this.studyIndex++;
        this.renderStudyQuestion();
      } else {
        await showAlert('O\'rganish rejimidagi barcha savollar tugadi.', 'Tayyor');
        this.showHome();
      }
    }

    studyPrev() {
      if (this.studyIndex > 0) {
        this.studyIndex--;
        this.renderStudyQuestion();
      }
    }

    showCountModal() {
      $('count-modal').classList.add('active');
    }

    hideCountModal() {
      $('count-modal').classList.remove('active');
    }

    startExam(count) {
      this.hideCountModal();
      const questions = sample(this.data, count);
      this.currentExam = new ExamRunner({
        title: this.subjectName,
        label: 'Test topshirish',
        questions,
        onExit: () => this.showHome(),
      });
      setHeaderBackVisible(true);
      this.currentExam.start();
    }
  }

  class PortalApp {
    constructor(config) {
      this.subjects = config.subjects || [];
      this.currentExam = null;
    }

    init() {
      $('brand').addEventListener('click', () => this.showHome());
      $('exam-prev').addEventListener('click', () => this.currentExam?.prev());
      $('exam-next').addEventListener('click', () => this.currentExam?.next());
      $('exam-finish').addEventListener('click', () => this.currentExam?.finish());
      $('result-home').addEventListener('click', () => this.showHome());
      this.renderHome();
      this.showHome();
    }

    showHome() {
      this.currentExam = null;
      setHeaderTitle('Fan yoki yakuniy testni tanlang');
      setScreen('home-screen');
    }

    renderHome() {
      const grid = $('subjects-grid');
      grid.textContent = '';

      this.subjects.forEach((subject, index) => {
        const link = create('a', 'subject-card');
        link.href = subject.href;
        link.appendChild(create('div', 'icon-box', String(index + 1)));
        link.appendChild(create('h2', '', subject.name));
        link.appendChild(
          create('p', 'card-text', `${subject.data.length} ta savol. O'rganish va test topshirish.`)
        );
        link.appendChild(create('div', 'card-action', 'Ochish'));
        grid.appendChild(link);
      });

      const examCard = create('button', 'subject-card exam-card');
      examCard.type = 'button';
      examCard.appendChild(create('div', 'icon-box', '✓'));
      examCard.appendChild(create('h2', '', 'Yakuniy test'));
      examCard.appendChild(
        create('p', 'card-text', 'Barcha fanlardan 50 ta tasodifiy savol.')
      );
      examCard.appendChild(create('div', 'card-action', 'Boshlash'));
      examCard.addEventListener('click', () => this.startMixedExam());
      grid.appendChild(examCard);
    }

    startMixedExam() {
      const total = 50;
      const base = Math.floor(total / this.subjects.length);
      let remainder = total % this.subjects.length;
      const questions = [];

      this.subjects.forEach((subject) => {
        const count = base + (remainder > 0 ? 1 : 0);
        remainder--;
        questions.push(...sample(subject.data, count));
      });

      this.currentExam = new ExamRunner({
        title: 'Yakuniy test',
        label: 'Barcha fanlar',
        questions: shuffle(questions).slice(0, total),
        onExit: () => this.showHome(),
      });
      this.currentExam.start();
    }
  }

  window.TestPortal = {
    initSubject(config) {
      new SubjectApp(config).init();
    },
    initPortal(config) {
      new PortalApp(config).init();
    },
  };
})();
