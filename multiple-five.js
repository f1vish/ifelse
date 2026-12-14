const firstInput = prompt("Введіть перше число:");
const secondInput = prompt("Введіть друге число:");

if (!firstInput || !secondInput || firstInput.trim() === "" || secondInput.trim() === "") {
  alert("Потрібно ввести обидва числа");
} else {
  const firstNumber = Number(firstInput);
  const secondNumber = Number(secondInput);

  if (Number.isNaN(firstNumber) || Number.isNaN(secondNumber)) {
    alert("Вводити можна лише числа");
  } else if ((firstNumber + secondNumber) % 5 === 0) {
    alert("Сума кратна 5");
  } else {
    alert("Сума не кратна 5");
  }
}
