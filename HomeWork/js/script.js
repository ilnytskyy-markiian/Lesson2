// Якщо змінна більше нуля - виведіть true, менше - false
//Перевірте це на варіантах  1, 0, -3.

// let value = NaN;

// value = 1;
// value = 0;
// value = -3;

// if(value > 0) {
//     console.log(true);
// } else {
//     console.log(false);
// }

// Якщо змінна ="test" - виведіть true,
//Перевірте це на варіантах  'test', "qwerty", true

// let string = "";

// string = "test";
// string = "qwerty";

// if(string == "test") {
//     console.log(true);
// } else {
//     console.log(false);
// }

// Якщо змінна більше 10 -  відніміть 5,
//менше - додайте 5, результат виведіть в консоль
//Перевірте це на варіантах  1, 10, 13.

// let value = NaN;

// value = 1;
// value = 10;
// value = 13;

// if(value > 10) {
//     value -= 5;
// } else if(value < 10) {
//     value += 5;
// }

// console.log(value);

//Зробіть сервіс який отримує число від 1 до 12
// виведіть місяць який дорівнює числу

// const month = parseInt(prompt("Введіть будь ласка число місяця"));

// switch(month) {
//     case 1: {
//         alert("Січень");
//         break;
//     }
//     case 2: {
//         alert("Лютий");
//         break;
//     }
//     case 3: {
//         alert("Березень");
//         break;
//     }
//     case 4: {
//         alert("Квітень");
//         break;
//     }
//     case 5: {
//         alert("Травень");
//         break;
//     }
//     case 6: {
//         alert("Червень");
//         break;
//     }
//     case 7: {
//         alert("Липень");
//         break;
//     }
//     case 8: {
//         alert("Серпень");
//         break;
//     }
//     case 9: {
//         alert("Вересень");
//         break;
//     }
//     case 10: {
//         alert("Жовтень");
//         break;
//     }
//     case 11: {
//         alert("Листопад");
//         break;
//     }
//     case 12: {
//         alert("Грудень");
//         break;
//     }

//     default: {
//         alert("Неправильне число місяця");
//         break;
//     }
// }

//Зробіть сервіс який отримує тризначне число
//Поверніть користувачу сумму цих чисел

// const value = parseInt(prompt("Введіть тризначне число"));

// if(value < 300 || value > 999) {
//     alert("Ви ввели не трьохзначне число.");
//     window.location.reload();
// } else {
//     const thirdRadix = Math.trunc(value / 100);
//     const secondRadix = Math.trunc((value - (thirdRadix * 100)) / 10);
//     const firstRadix = Math.trunc(Math.trunc(value - (thirdRadix * 100) - (secondRadix * 10)));

//     console.log("Число: " + thirdRadix + secondRadix + firstRadix);

//     console.log("Сума чисел: " + (thirdRadix + secondRadix + firstRadix));
    
// }