const firstInputDivisibility = prompt("Введіть перше число: ");
const secondInputDivisibility = prompt("Введіть друге число:");

if (
  firstInputDivisibility === null ||
  secondInputDivisibility === null ||
  firstInputDivisibility.trim() === "" ||
  secondInputDivisibility.trim() === ""
) {
  console.log("Дані не введені");
} else {
  const num1 = Number(firstInputDivisibility);
  const num2 = Number(secondInputDivisibility);

  if (Number.isNaN(num1) || Number.isNaN(num2)) {
    console.log("Потрібно ввести коректні числа");
  } else if (num2 === 0) {
    console.log("Ділити на нуль не можна");
  } else {
    const isDivisible = num1 % num2 === 0;
    console.log(isDivisible);
  }
}
