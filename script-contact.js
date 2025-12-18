// Функция отправки сообщения
function sendMessage() {

  // Получаем значения из полей
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  // Проверка: все ли поля заполнены
  if (name === "" || email === "" || message === "") {
    document.getElementById("successMessage").innerText = "Пожалуйста, заполните все поля";
    document.getElementById("successMessage").style.color = "red";
    return;
  }

  // Если всё заполнено — показываем успех
  document.getElementById("successMessage").innerText = "Отправлено успешно";
  document.getElementById("successMessage").style.color = "green";

  // Очищаем поля формы
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("message").value = "";
}
