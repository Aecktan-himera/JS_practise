'use strict'
let title = prompt("Как называется ваш проект?");
let screens = prompt("Какие типы экранов нужно разработать?"); // "Простые, Сложные, Интерактивные" 
let screenPrice = Number(prompt("Сколько будет стоить данная работа?"));
let rollback = 68;
let adaptive = confirm("Нужен ли адаптив на сайте?");
let service1 = prompt("Какой дополнительный тип услуги нужен?");
let servicePrice1 = Number(prompt("Сколько это будет стоить?"));
let service2 = prompt("Какой дополнительный тип услуги нужен?");
let servicePrice2 = Number(prompt("Сколько это будет стоить?"));

let fullPrice = screenPrice + servicePrice1 + servicePrice2;
let servicePercentPrice = Math.ceil(fullPrice - fullPrice * (rollback/100), 2);

console.log(servicePercentPrice);

console.log(typeof title);
console.log(typeof fullPrice);
console.log(typeof adaptive);
console.log(screens.length);

console.log(`Стоимость верстки экранов ${screenPrice} рублей/ долларов/гривен/юани`);
console.log(`Стоимость разработки сайта ${fullPrice} рублей/ долларов/гривен/юани`);



const screens_arr = screens.toLowerCase().split(", ");
console.log(screens_arr);
console.log(`Процент отката посреднику за работу ${fullPrice * (rollback/100)}`);

if (fullPrice >= 30000) {
    console.log("Даем скидку в 10%")
} else if (fullPrice >= 15000 && fullPrice < 30000) {
    console.log("Даем скидку в 5%")
} else if (fullPrice >= 0 && fullPrice < 15000) {
    console.log("Скидка не предусмотрена")
} else {
    console.log("Что-то пошло не так")
}