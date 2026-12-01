// =====  Парне чи непарне =====
{
  const input = prompt('Введіть ціле число:');

  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Потрібно ввести ціле число');
  } else {
    const num = Number(input);

    if (Number.isNaN(num) || !Number.isInteger(num)) {
      console.log('Потрібно ввести ціле число');
    } else if (num % 2 === 0) {
      console.log(`Число ${num} парне`);
    } else {
      console.log(`Число ${num} непарне`);
    }
  }
}

// =====  Знак числа =====
{
  const input = prompt('Введіть число:');

  if (!input) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const num = Number(input);

    if (Number.isNaN(num)) {
      console.log('Введено не число');
    } else if (num > 0) {
      console.log(`Число ${num} додатне`);
    } else if (num < 0) {
      console.log(`Число ${num} від'ємне`);
    } else {
      console.log('Це нуль');
    }
  }
}

// ===== Завдання 3. Більше з двох чисел =====
{
  const inputA = prompt('Завдання 3. Введіть перше число:');

  if (inputA === null) {
    console.log('Введення скасовано');
  } else {
    const inputB = prompt('Введіть друге число:');

    if (inputB === null) {
      console.log('Введення скасовано');
    } else if (inputA.trim() === '' || inputB.trim() === '') {
      console.log('Потрібно ввести обидва числа');
    } else {
      const a = Number(inputA);
      const b = Number(inputB);

      if (Number.isNaN(a) || Number.isNaN(b)) {
        console.log('Обидва значення мають бути числами');
      } else if (a > b) {
        console.log(`Більше число: ${a}`);
      } else if (b > a) {
        console.log(`Більше число: ${b}`);
      } else {
        console.log('Числа рівні');
      }
    }
  }
}

// ===== Рівень навчальних досягнень =====
{
  const input = prompt(' Введіть оцінку (1–12):');

  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Оцінка має бути цілим числом від 1 до 12');
  } else {
    const score = Number(input);
    const isValidScore = !Number.isNaN(score) && Number.isInteger(score) && score >= 1 && score <= 12;

    if (!isValidScore) {
      console.log('Оцінка має бути цілим числом від 1 до 12');
    } else if (score <= 3) {
      console.log('Початковий рівень');
    } else if (score <= 6) {
      console.log('Середній рівень');
    } else if (score <= 9) {
      console.log('Достатній рівень');
    } else {
      console.log('Високий рівень');
    }
  }
}

