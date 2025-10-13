"use strict";
var services = {
    "стрижка": "60 грн",
    "гоління": "80 грн",
    "Миття голови": "100 грн",
    price: function () {
        let totalPrice = 0;
        for (let key in this) {
            if (typeof this[key] === "string") {
                totalPrice += parseFloat(this[key]);
            }
        }
        console.log('Загальна сума послуг = ' + totalPrice + ' грн');
    },
    minPrice: function () {
        let minPrice;
        let firstValue = true;

        for (let key in this) {
            if (typeof this[key] === "string") {
                let price = parseFloat(this[key]);

                if (firstValue) {
                    minPrice = price;
                    firstValue = false;
                } else if (price < minPrice) {
                    minPrice = price;
                }
            }
        }
        console.log('Мінімальна ціна послуги = ' + minPrice + ' грн');
    },

    maxPrice: function () {
        let maxPrice;
        let firstValue = true;

        for (let key in this) {
            if (typeof this[key] === "string") {
                let price = parseFloat(this[key]);

                if (firstValue) {
                    maxPrice = price;
                    firstValue = false;
                } else if (price > maxPrice) {
                    maxPrice = price;
                }
            }
        }
        console.log('Максимальна ціна послуги = ' + maxPrice + ' грн');
    }
};

services['Розбити скло'] = "200 грн";
services['Зачіска'] = "50.75 грн";
services['Підрізати нігті'] = "20.45 грн";

// delete services['Підрізати нігті'];

services.price();
services.minPrice();
services.maxPrice();