alert("purchase")

const discount1 = 3;
const discount2 = 5;
const totalMax1 = 500;
const totalMax2 = 800;
const PERCENT_DIVISOR = 100;
const TOTAL_MIN = 0;

const amountInput = prompt("Введіть суму покупки:");

if (amountInput === null || amountInput.trim() === "") {
  alert("Ви не ввели суму покупки");
} else {
  const amount = Number(amountInput);

  if (Number.isNaN(amount) || amount <= TOTAL_MIN) {
    alert("Введіть коректне додатне число");
  } else {
    let finalAmount = amount;

    if (amount > totalMax2) {
      finalAmount -= (amount * discount2) / PERCENT_DIVISOR;
    } else if (amount > totalMax1) {
      finalAmount -= (amount * discount1) / PERCENT_DIVISOR;
    }

    alert("Остаточна сума покупки: " + finalAmount + " грн");
  }
}
