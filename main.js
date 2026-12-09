const firstInput = prompt("Введіть перше число:");
const secondInput = prompt("Введіть друге число:");

const firstNumber = Number(firstInput);
const secondNumber = Number(secondInput);

const sum = firstNumber + secondNumber;

if (sum % 5 === 0) {
  alert("Сума кратна 5");
} else {
  alert("Сума не кратна 5");
}