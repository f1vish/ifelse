const amountInput = prompt("Введіть суму покупки:");

if (amountInput === null || amountInput.trim() === "") {
  alert("Помилка: ви не ввели суму покупки.");
} else {
  const amount = Number(amountInput);

  if (Number.isNaN(amount) || amount <= 0) {
    alert("Помилка: введіть коректне додатне число.");
  } else {
    let finalAmount = amount;

    if (amount > 800) {
      finalAmount = amount * 0.95;
    } else if (amount > 500) {
      finalAmount = amount * 0.97;
    }

    alert("Остаточна сума покупки: " + finalAmount + " грн");
  }
}
