let title = "Сайт"
const screens = "Простые, Сложные, Интерактивные" 
let screenPrice = 10
let rollback = 68
let fullPrice = 7200
let adaptive = true;

console.log(typeof title);
console.log(typeof fullPrice);
console.log(typeof adaptive);
console.log(screens.length);
console.log(`Стоимость верстки экранов ${screenPrice} рублей/ долларов/гривен/юани`);
console.log(`Стоимость разработки сайта ${fullPrice} рублей/ долларов/гривен/юани`);

const screens_arr = screens.toLowerCase().split(", ");
console.log(screens_arr);
console.log(`Процент отката посреднику за работу ${fullPrice * (rollback/100)}`);