const firstInput = prompt("Введіть перше число: ");
const secondInput = prompt("Введіть друге число:");

if (
  firstInput === null ||
  secondInput === null ||
  firstInput.trim() === "" ||
  secondInput.trim() === ""
) {
  console.log("Помилка: дані не введені");
} else {
  const num1 = Number(firstInput);
  const num2 = Number(secondInput);

  if (Number.isNaN(num1) || Number.isNaN(num2)) {
    console.log("Помилка: потрібно ввести коректні числа");
  } else if (num2 === 0) {
    console.log("Помилка: ділити на нуль не можна");
  } else {
    const isDivisible = num1 % num2 === 0;
    console.log(isDivisible);
  }
}
