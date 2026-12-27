// "Can you read the traffic?": three chart-reading questions.
{
  const QUESTIONS = [
    {
      question: 'Which hour was the busiest?',
      answers: ['8 AM', 'Noon', '5 PM', '8 PM'],
      correct: 0,
      right: 'All five people in our study found the busiest hour too.',
      wrong: 'The tallest bar is at 8 AM.',
      chart: 'Bar chart of vehicles per hour. The tallest bar is at 8 AM.'
    },
    {
      question: 'About how many vehicles headed north?',
      answers: ['700', '1,200', '1,900', '2,400'],
      correct: 2,
      right: 'All five people in our study read the northbound count too.',
      wrong: 'Follow the line up to N. It stops just short of 2,000.',
      chart: 'Radar chart of vehicles by direction. North reaches about 1,900.'
    },
    {
      question: 'What was the slowest average speed?',
      answers: ['16 mph', '19 mph', '24 mph', '35 mph'],
      correct: 0,
      right: 'Four of the five people in our study got this one.',
      wrong: 'The darkest square is 16 mph, heading south at 8 AM.',
      chart: 'Table of average speeds by direction and hour. The lowest is 16 miles per hour, south at 8 AM.'
    }
  ];

  const chart = document.getElementById('quiz-chart');
  const charts = document.querySelectorAll('[data-chart]');
  const number = document.getElementById('quiz-number');
  const question = document.getElementById('quiz-question');
  const buttons = [...document.querySelectorAll('[data-answer]')];
  const feedback = document.getElementById('quiz-feedback');
  const next = document.getElementById('quiz-next');

  let current = 0;
  let score = 0;
  let answered = false;

  const ask = () => {
    const q = QUESTIONS[current];
    answered = false;
    charts.forEach((group, i) => { group.toggleAttribute('hidden', i !== current); });
    chart.setAttribute('aria-label', q.chart);
    number.textContent = current + 1;
    question.textContent = q.question;
    buttons.forEach((button, i) => {
      button.textContent = q.answers[i];
      button.classList.remove('is-right', 'is-wrong');
    });
    feedback.textContent = '';
    next.hidden = true;
  };

  const choose = (picked) => {
    if (answered) return;
    answered = true;
    const q = QUESTIONS[current];
    const last = current === QUESTIONS.length - 1;
    const isRight = picked === q.correct;
    if (isRight) score += 1;

    buttons[q.correct].classList.add('is-right');
    buttons[q.correct].textContent = `✓ ${q.answers[q.correct]}`;
    if (!isRight) {
      buttons[picked].classList.add('is-wrong');
      buttons[picked].textContent = `✕ ${q.answers[picked]}`;
    }

    let text = isRight ? `Right. ${q.right}` : `Not quite. ${q.wrong}`;
    if (last) text += ` You got ${score} of 3. In our study, the charts were not the hard part. The app around them was.`;
    feedback.textContent = text;
    next.textContent = last ? 'Start over' : 'Next question';
    next.hidden = false;
  };

  buttons.forEach((button, i) => button.addEventListener('click', () => choose(i)));
  next.addEventListener('click', () => {
    if (current === QUESTIONS.length - 1) {
      current = 0;
      score = 0;
    } else {
      current += 1;
    }
    ask();
    // The button that was just used is hidden now, so keep keyboard users in the quiz.
    buttons[0].focus();
  });
}
