function register() {                                                        // Функция register — запускается при регистрации пользователя
    let fullname = document.getElementById("fullname").value.trim(); 
    // document.getElementById("fullname") — ищет элемент с id="fullname"
    // .value — берёт введённый текст
    // .trim() — удаляет пробелы в начале и конце

    let email = document.getElementById("email").value.trim();                // Получаем значение поля email и убираем лишние пробелы

    let pass = document.getElementById("password").value;                     // Получаем значение поля пароля

    let pass2 = document.getElementById("password2").value;                   // Получаем значение поля подтверждения пароля

    let result = document.getElementById("regResult");                        // Элемент, куда будет выводиться сообщение о результате регистрации

    // Проверка: все поля должны быть заполнены
    if (fullname === "" || email === "" || pass === "" || pass2 === "") {
        result.style.color = "red";                                           // result.style.color — меняем цвет текста результата на красный
        result.textContent = "Заполните все поля!";                           // Показываем текст ошибки
        return;                                                               // return — прекращает выполнение функции
    }

    // Проверка формата email
    if (!email.includes("@")) {                                               // !email.includes("@") — если email НЕ содержит символ @
        result.style.color = "red";
        result.textContent = "Email указан в неверном формате!";
        return;
    }

    // Проверка длины пароля
    if (pass.length < 6) {                                                    // pass.length — длина строки
        result.style.color = "red";
        result.textContent = "Пароль должен быть не меньше 6 символов!";
        return;
    }

    // Проверка совпадения паролей
    if (pass !== pass2) {                                                     // !== — оператор «не равно»
        result.style.color = "red";
        result.textContent = "Пароли не совпадают!";
        return;
    }

    // Если все проверки пройдены
    result.style.color = "green";                                             // Делаем цвет текста зелёным (успех)

    result.textContent = fullname + ",Вы успешно зарегистрировались!";        // Выводим успешное сообщение с именем пользователя
}