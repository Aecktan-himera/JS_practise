"use strict";
//Блок объявления переменных
let title = prompt("Как называется ваш проект?");
let screens = prompt("Какие типы экранов нужно разработать?"); // "Простые, Сложные, Интерактивные"
let screenPrice = Number(prompt("Сколько будет стоить данная работа?"));
let rollback = 68;
let adaptive = confirm("Нужен ли адаптив на сайте?");
let service1 = prompt("Какой дополнительный тип услуги нужен?");
let servicePrice1 = Number(prompt("Сколько это будет стоить?"));
let service2 = prompt("Какой дополнительный тип услуги нужен?");
let servicePrice2 = Number(prompt("Сколько это будет стоить?"));

//Блок объявления функций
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

const getAllServicePrices = function (price1, price2) {
  return price1 + price2;
};

function getFullPrice(screenPrice, allServicePrices) {
  return screenPrice + allServicePrices;
}

function getTitle(title) {
  if (!title) {
    return "";
  } else {
    const trimmed = title.trim();
    return trimmed.at(0).toUpperCase() + trimmed.slice(1).toLowerCase();
  }
}

function getServicePercentPrices() {
  return Math.ceil(fullPrice - fullPrice * (rollback / 100),2);
}

//Блок бизнес-логики
const screens_arr = screens ? screens.toLowerCase().split(", ") : [];
const allServicePrices = getAllServicePrices(servicePrice1, servicePrice2);
const fullPrice = getFullPrice(screenPrice, allServicePrices);
const servicePercentPrice = getServicePercentPrices();
title = getTitle(title)

//Блок вывода
showTypeOf(title);
showTypeOf(screenPrice);
showTypeOf(adaptive);
console.log(screens_arr);
console.log(getRollbackMessage(fullPrice));
console.log(servicePercentPrice);