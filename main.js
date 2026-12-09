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


// 2

const menu =
  "1 - Чай\n" +
  "2 - Кава\n" +
  "3 - Сік\n" +
  "4 - Вода";

const choice = prompt(menu);

if (choice === "1") {
  alert("Ви обрали чай");
} else if (choice === "2") {
  alert("Ви обрали каву");
} else if (choice === "3") {
  alert("Ви обрали сік");
} else if (choice === "4") {
  alert("Ви обрали воду");
} else {
  alert("Такого напою у нас нема");
}


// 3

const amount = Number(prompt("Введіть суму покупки:"));

let finalAmount = amount;

if (amount > 800) {
  finalAmount = amount * 0.95;
} else if (amount > 500) {
  finalAmount = amount * 0.97;
}

alert("Остаточна сума покупки: " + finalAmount + " грн");


// 4

const Num1 = Number(prompt("Введіть перше число:"));
const Num2 = Number(prompt("Введіть друге число:"));

const isDivide = Num1 % Num2

if(isDivide === 0) {
    console.log(true);
} else {
    console.log(false);
}