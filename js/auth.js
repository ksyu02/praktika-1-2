function register() {

    const username = document.getElementById("registerUsername").value;
    const password = document.getElementById("registerPassword").value;

    if(username === "" || password === "") {
        alert("Заполните все поля");
        return;
    }

    const user = {
        username: username,
        password: password
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Регистрация успешна");

    window.location.href = "login.html";
}


function login() {

    const username = document.getElementById("loginUsername").value;
    const password = document.getElementById("loginPassword").value;

    const savedUser = JSON.parse(localStorage.getItem("user"));

    if(savedUser === null) {
        alert("Пользователь не найден");
        return;
    }

    if(username === savedUser.username &&
       password === savedUser.password) {

        alert("Вход выполнен");

        window.location.href = "index.html";

    } else {

        alert("Неверный логин или пароль");
    }
}