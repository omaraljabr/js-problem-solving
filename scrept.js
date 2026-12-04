
// Question 1: Personalized Greeting

let name = prompt("Enter your name:");
let age = prompt("Enter your age:");
let birthYear = 2026 - Number(age);

console.log("Hello " + name + "! You are " + age + " years old and you were born around " + birthYear);


/* Question 2: Currency Converter */

let egp = prompt("Enter amount in EGP:");

egp = Number(egp);

let usd = egp / 47.22;
let eur = egp / 54.35;
let gbp = egp / 61.95;

console.log(
    egp + " EGP = $" + usd.toFixed(2) +
    " USD, €" + eur.toFixed(2) +
    " EUR, £" + gbp.toFixed(2) + " GBP"
);


// Question 3: Even or Odd Checker

let number = prompt("Enter a number:");

number = Number(number);

if (number % 2 === 0) {
    console.log(number + " is an even number");
} else {
    console.log(number + " is an odd number");
}


// Question 4: Time-Based Greeting

let hour = 14;

if (hour >= 0 && hour <= 11) {
    console.log("Good morning!");
} else if (hour >= 12 && hour <= 17) {
    console.log("Good afternoon!");
} else if (hour >= 18 && hour <= 23) {
    console.log("Good evening!");
} else {
    console.log("Invalid hour!");
}


// Question 5: Average Score Calculator

let score1 = Number(prompt("Enter first subject score:"));
let score2 = Number(prompt("Enter second subject score:"));
let score3 = Number(prompt("Enter third subject score:"));

let average = (score1 + score2 + score3) / 3;

if (average >= 50) {
    console.log("Average: " + average.toFixed(2) + ", Status: Pass");
} else {
    console.log("Average: " + average.toFixed(2) + ", Status: Fail");
}


// Question 6: Simple Calculator

let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));

let operator = prompt("Enter operator (+, -, *, /):");

let result;

switch (operator) {
    case "+":
        result = num1 + num2;
        break;

    case "-":
        result = num1 - num2;
        break;

    case "*":
        result = num1 * num2;
        break;

    case "/":
        if (num2 !== 0) {
            result = num1 / num2;
        } else {
            console.log("Cannot divide by zero!");
        }
        break;

    default:
        console.log("Invalid operator!");
}

if (result !== undefined) {
    console.log(num1 + " " + operator + " " + num2 + " = " + result);
}


// Question 7: Multiplication Table

let num = Number(prompt("Enter a number:"));

for (let i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + (num * i));
}


// Question 8: Even Numbers Printer

for (let i = 2; i <= 10; i += 2) {
    console.log(i);
}


// Question 9: Factorial Calculator

let factorial = 1;

for (let i = 1; i <= 5; i++) {
    factorial = factorial * i;
}

console.log(factorial);


// Question 10: Smallest Integer Finder

let n = 1;

while (n * n <= 50) {
    n++;
}

console.log(n);


// Question 11: Value Swapper

let swapNum1 = Number(prompt("Enter first number:"));
let swapNum2 = Number(prompt("Enter second number:"));

swapNum1 = swapNum1 + swapNum2;
swapNum2 = swapNum1 - swapNum2;
swapNum1 = swapNum1 - swapNum2;

console.log("After Swapping: num1=" + swapNum1 + ", num2=" + swapNum2);


// Question 12: Movie Access Checker

let movieAge = Number(prompt("Enter your age:"));

let ticket = prompt("Do you have a ticket? (yes/no)");

let hasTicket = ticket.toLowerCase() === "yes";

let access = movieAge >= 18 || hasTicket;

console.log("Access granted: " + access);


// Question 13: Largest Number Finder

let a = Number(prompt("Enter first number:"));
let b = Number(prompt("Enter second number:"));
let c = Number(prompt("Enter third number:"));

let largest;

if (a >= b) {
    if (a >= c) {
        largest = a;
    } else {
        largest = c;
    }
} else {
    if (b >= c) {
        largest = b;
    } else {
        largest = c;
    }
}

console.log("Largest number is: " + largest);


// Question 14: Salary Calculator

let hours = Number(prompt("Enter hours worked:"));
let rate = Number(prompt("Enter hourly rate:"));

let regularPay;
let overtimePay;

if (hours > 40) {
    regularPay = 40 * rate;
    overtimePay = (hours - 40) * rate * 1.5;
} else {
    regularPay = hours * rate;
    overtimePay = 0;
}

let totalSalary = regularPay + overtimePay;

console.log(
    "Regular: $" + regularPay +
    ", Overtime: $" + overtimePay +
    ", Total: $" + totalSalary
);


// Question 15: BMI Calculator

let weight = Number(prompt("Enter your weight in kg:"));
let height = Number(prompt("Enter your height in meters:"));

let bmi = weight / (height * height);

let category;

if (bmi < 18.5) {
    category = "Underweight";
} else if (bmi < 25) {
    category = "Normal weight";
} else if (bmi < 30) {
    category = "Overweight";
} else {
    category = "Obese";
}

console.log("BMI: " + bmi.toFixed(2) + " - " + category);


// Question 16: Shopping Cart Total

let amount = Number(prompt("Enter purchase amount:"));

let tax = amount * 0.10;
let discount = 0;

if (amount > 100) {
    discount = amount * 0.05;
}

let finalPrice = amount + tax - discount;

console.log(
    "Subtotal: $" + amount +
    ", Tax: $" + tax +
    ", Discount: $" + discount +
    ", Final: $" + finalPrice
);


// Question 17: ATM Simulator

let currentBalance = 500;

let operation = Number(prompt(
    "Choose an operation:\n1: Balance\n2: Withdraw\n3: Deposit"
));

let atmAmount;

switch (operation) {
    case 1:
        console.log("Your balance is: $" + currentBalance);
        break;

    case 2:
        atmAmount = Number(prompt("Enter amount to withdraw:"));

        if (atmAmount > 0 && atmAmount <= currentBalance) {
            currentBalance = currentBalance - atmAmount;

            console.log(
                "Withdrew $" + atmAmount +
                ". New balance: $" + currentBalance
            );
        } else {
            console.log("Invalid amount or insufficient balance!");
        }
        break;

    case 3:
        atmAmount = Number(prompt("Enter amount to deposit:"));

        if (atmAmount > 0) {
            currentBalance = currentBalance + atmAmount;

            console.log(
                "Deposited $" + atmAmount +
                ". New balance: $" + currentBalance
            );
        } else {
            console.log("Invalid deposit amount!");
        }
        break;

    default:
        console.log("Invalid operation!");
}



// Question 18: FizzBuzz

for (let i = 1; i <= 100; i++) {

    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }

}


// Question 19: Star Pattern Printer

let rows = Number(prompt("Enter number of rows:"));

for (let i = 1; i <= rows; i++) {

    let stars = "";

    for (let j = 1; j <= i; j++) {
        stars = stars + "*";
    }

    console.log(stars);
}


// Question 20: Sum of Digits

let digitNumber = prompt("Enter a number:");

let sum = 0;

for (let i = 0; i < digitNumber.length; i++) {
    let digit = Number(digitNumber[i]);

    sum = sum + digit;
}

console.log("Sum of digits: " + sum);
