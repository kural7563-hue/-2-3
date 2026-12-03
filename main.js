// let num1 = Number(prompt("Введите первое число:"));
// let num2 = Number(prompt("Введите второе число:"));
// let operation = prompt("Введите операцию (+, -, *, /):");

// if (operation === "+") {
//     alert(num1 + num2);
// } else if (operation === "-") {
//     alert(num1 - num2);
// } else if (operation === "*") {
//     alert(num1 * num2);
// } else if (operation === "/") {
//     alert(num2 !== 0 ? num1 / num2 : "На ноль делить нельзя!");
// } else {
//     alert("Неверная операция!");
// }

// let num = Number(prompt("Введите число:"));

// if (num % 2 === 0) {
//     alert("Чётное число");
// } else {
//     alert("Нечётное число");
// }

// let login = prompt("Введите логин:");
// let password = prompt("Введите пароль:");

// if (login === "admin" && password === "1234") {
//     alert("Добро пожаловать");
// } else {
//     alert("Ошибка");
// }

// let age = Number(prompt("Сколько вам лет?"));

// if (age < 7 || age > 65) {
//     alert("Бесплатно");
// } else {
//     alert("300 рублей");
// }

// let color = prompt("Введите цвет светофора:");

// if (color === "красный") {
//     alert("Стой");
// } else if (color === "жёлтый") {
//     alert("Жди");
// } else if (color === "зелёный") {
//     alert("Иди");
// } else {
//     alert("Нет такого цвета");
// }   

let random = Math.floor(Math.random() * 5) + 1;

let answer = Number(prompt("Угадай число от 1 до 5:"));

if (answer === random) {
    alert("Ты угадал!");
} else if (answer > random) {
    alert("Меньше!");
} else {
    alert("Больше!");
}