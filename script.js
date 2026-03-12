let lastName = 'Пупкин';
let firstName = 'Вася';
let middleName = 'Иванович';

console.log(lastName);
console.log(firstName);
console.log(middleName);
console.log(`${lastName} ${firstName} ${middleName}`);

const dateNumber = {
  1: "добрый",
  2: "смелый",
  3: "умный",
  4: "весёлый",
  5: "хитрый", 
  6: "сильный",
  7: "терпеливый",
  8: "уверенный",
  9: "вежливый",
  10: "мудрый"
};

const monthColor = {
  january: "синий",
  february: "голубой",
  march: "зелёный",
  april: "жёлтый",
  may: "розовый",
  june: "фиолетовый",
  july: "оранжевый",
  august: "салатовый",
  september: "коричневый",
  october: "красный",
  november: "серый",
  december: "белый"
};

const yearAnimal = {
  2000: "дракон",
  2001: "змея",
  2002: "лошадь",
  2003: "коза",
  2004: "обезьяна",
  2005: "петух",
  2006: "собака",
  2007: "свинья",
  2008: "крыса",
  2009: "бык",
  2010: "тигр",
  2011: "кролик"
};

const numberSelect = document.getElementById('number');
const monthSelect = document.getElementById('month');
const yearSelect = document.getElementById('year');
const resultBlock = document.getElementById('result');


function handleSelectChange() {
  console.log('Значение поменялось!');

  let finalQuantity = (dateNumber[numberSelect.value]);
  let finalColor = (monthColor[monthSelect.value]);
  let finalAnimal = (yearAnimal[yearSelect.value]);

  let finalResult = `${finalQuantity} ${finalColor} ${finalAnimal}`;

  resultBlock.textContent = finalResult;
}

numberSelect.addEventListener('change', handleSelectChange);
monthSelect.addEventListener('change', handleSelectChange);
yearSelect.addEventListener('change', handleSelectChange);