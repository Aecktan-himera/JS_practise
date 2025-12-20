"use strict";
//Блок объявления переменных
let title;
let screens;
let screenPrice;
let adaptive;
let service1;
let service2;
let screens_arr;
let allServicePrices;
let fullPrice;
let servicePercentPrice;
let rollback = 68;

//Блок объявления функций
const isNumber = (num) => {
  return !isNaN(parseFloat(num)) && isFinite(num);
};

const asking = function () {
  title = prompt("Как называется ваш проект?", "Калькулятор верстки");
  screens = prompt("Какие типы экранов нужно разработать?", "Простые, Сложные"); // "Простые, Сложные, Интерактивные"

  do {
    screenPrice = prompt("Сколько будет стоить данная работа?");
  } while (!isNumber(screenPrice));
  

  adaptive = confirm("Нужен ли адаптив на сайте?");
};

const showTypeOf = function (variable) {
  console.log(variable, typeof variable);
};

const getRollbackMessage = function (price) {
  if (price >= 30000) {
    return "Даем скидку в 10%";
  } else if (price >= 15000 && price < 30000) {
    return "Даем скидку в 5%";
  } else if (price >= 0 && price < 15000) {
    return "Скидка не предусмотрена";
  } else {
    return "Что-то пошло не так";
  }
};

const getAllServicePrices = function () {
  let sum = 0;

  for (let i = 0; i < 2; i++) {
    let price = 0;

    if (i === 0) {
      service1 = prompt("Какой дополнительный тип услуги нужен?");
    } else if (i === 1) {
      service2 = prompt("Какой дополнительный тип услуги нужен?");
    }

    do {
      price = prompt("Сколько это будет стоить?");
    } while (!isNumber(price));

    sum += +price;
  }

  return sum;
};

function getFullPrice() {
  return +screenPrice + allServicePrices;
}

function getTitle() {
  if (!title) {
    return "";
  } else {
    const trimmed = title.trim();
    return trimmed.at(0).toUpperCase() + trimmed.slice(1).toLowerCase();
  }
}

function getServicePercentPrices() {
  return Math.ceil(fullPrice - fullPrice * (rollback / 100), 2);
}

//Блок бизнес-логики
asking();
screens_arr = screens ? screens.toLowerCase().split(", ") : [];
allServicePrices = getAllServicePrices();
fullPrice = getFullPrice();
servicePercentPrice = getServicePercentPrices();
title = getTitle();

//Блок вывода
showTypeOf(title);
showTypeOf(screenPrice);
showTypeOf(adaptive);

console.log("allServicePrices", allServicePrices);

console.log(screens_arr);
console.log(getRollbackMessage(fullPrice));
console.log(servicePercentPrice);
