const quiz = [
    {
      q: "Who among the following doesn't have the record of playing the most World Cup?",
      options: ["Antonio Carbajal", "Lothar Matthaus", "Franz Beckenbauer", "Rafael Marquez"],
      answer: 2
    },
    {
      q: "Which language is used to style web pages?",
      options: ["HTML", "CSS", "Python", "Java"],
      answer: 1
    },
    {
      q: "JavaScript is mainly used for?",
      options: ["Structure", "Styling", "Interactivity", "Database"],
      answer: 2
    }
  ];

  let index = 0;
  let time = 15;
  let timer;

  const questionEl = document.getElementById('question');
  const optionsEl = document.getElementById('options');
  const timerEl = document.getElementById('timer');
  const nextBtn = document.getElementById('nextBtn');
  const progress = document.getElementById('progress');
  const progressText = document.getElementById('progressText');

  function loadQuestion() {
    clearInterval(timer);
    time = 15;
    timerEl.textContent = '⏱ ' + time;
    timer = setInterval(countdown, 1000);

    const q = quiz[index];
    questionEl.textContent = q.q;
    optionsEl.innerHTML = '';
    nextBtn.style.display = 'none';
    progressText.textContent = `${index + 1} of ${quiz.length}`;
    progress.style.width = ((index + 1) / quiz.length) * 100 + '%';

    q.options.forEach((opt, i) => {
      const div = document.createElement('div');
      div.className = 'option';
      div.textContent = opt;
      div.onclick = () => selectOption(div, i);
      optionsEl.appendChild(div);
    });
  }

  function selectOption(element, selected) {
    clearInterval(timer);
    const correct = quiz[index].answer;
    const options = document.querySelectorAll('.option');

    options.forEach((opt, i) => {
      opt.classList.add('disabled');
      if (i === correct) opt.classList.add('correct');
      if (i === selected && selected !== correct) opt.classList.add('wrong');
    });

    nextBtn.style.display = 'block';
  }

  function countdown() {
    time--;
    timerEl.textContent = '⏱ ' + time;
    if (time === 0) {
      clearInterval(timer);
      selectOption(document.querySelectorAll('.option')[quiz[index].answer], quiz[index].answer);
    }
  }
 nextBtn.onclick = () => {
    index++;
    if (index < quiz.length) {
      loadQuestion();
    } else {
      document.querySelector('.card').innerHTML = '<h2>🎉 Quiz Completed!</h2>';
    }
  };

  loadQuestion();
  
let score = 0;

function selectOption(element, selected) {
  clearInterval(timer);
  const correct = quiz[index].answer;
  const options = document.querySelectorAll('.option');

  options.forEach((opt, i) => {
    opt.classList.add('disabled');
    if (i === correct) opt.classList.add('correct');
    if (i === selected && selected !== correct) opt.classList.add('wrong');
  });

  if (selected === correct) score++;

  nextBtn.style.display = 'block';
}
