// ми ще не проходили створення функцій, але в завданні сказано що потрібно її написати
function selectDrink() {
  const menu = "1 - Чай\n2 - Кава\n3 - Сік\n4 - Вода\nВведiть числом ваш вибiр:";

  const choice = prompt(menu);

  if (choice === null || choice.trim() === "") {
    alert("Ви скасували вибір або нічого не ввели");
    return;
  }

  const normalizedChoice = choice.trim();

  if (normalizedChoice === "1") {
    alert("Ви обрали чай");
  } else if (normalizedChoice === "2") {
    alert("Ви обрали каву");
  } else if (normalizedChoice === "3") {
    alert("Ви обрали сік");
  } else if (normalizedChoice === "4") {
    alert("Ви обрали воду");
  } else {
    alert("Такого напою у нас нема");
  }
}

selectDrink();
