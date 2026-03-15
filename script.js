const numberSelect = document.getElementById('number');
const monthSelect = document.getElementById('month');
const yearSelect = document.getElementById('year');
const resultBlock = document.getElementById('result');


function handleSelectChange() {
  console.log('Значение поменялось!');

  let finalQuantity = (numberSelect.value);
  let finalColor = (monthSelect.value);
  let finalAnimal = (yearSelect.value);

  let finalResult = `${finalQuantity} ${finalColor} ${finalAnimal}`;

  resultBlock.textContent = finalResult;
}

numberSelect.addEventListener('change', handleSelectChange);
monthSelect.addEventListener('change', handleSelectChange);
yearSelect.addEventListener('change', handleSelectChange);
