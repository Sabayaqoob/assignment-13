function calculateBill() {
    let numberOfItems = parseInt(prompt("Enter number of items:"));
    let total = 0;

    for (let i = 1; i <= numberOfItems; i++) {
        let price = parseFloat(prompt("Enter price of item " + i + ":"));
        total += price;
    }

    if (total > 5000) {
        total = total - (total * 0.10);
    }

    return total;
}

2- Student Result System
let finalBill = calculateBill();
console.log("Final Bill: " + finalBill);

function calculateGrade(average) {
    if (average >= 80) {
        return "A";
    } else if (average >= 60) {
        return "B";
    } else if (average >= 40) {
        return "C";
    } else {
        return "Fail";
    }
}

function studentResult() {
    let name = prompt("Enter student name:");
    let total = 0;

    for (let i = 1; i <= 5; i++) {
        let marks = parseFloat(prompt("Enter marks for subject " + i + ":"));
        total += marks;
    }

    let average = total / 5;
    let grade = calculateGrade(average);

    console.log("Name: " + name);
    console.log("Total: " + total);
    console.log("Average: " + average);
    console.log("Grade: " + grade);
}

studentResult();

3- ATM Withdrawal System

function withdrawMoney(balance) {
    for (let i = 1; i <= 3; i++) {
        let amount = parseFloat(prompt("Enter amount to withdraw:"));

        if (amount > balance) {
            console.log("Insufficient balance");
        } else {
            balance = balance - amount;
            console.log("Withdrawal successful");
            console.log("Remaining Balance: " + balance);
            return;
        }
    }
    console.log("Transaction failed after 3 attempts");
}

let balance = 10000;
withdrawMoney(balance);

4- Restaurant Order System
function calculateOrder() {
    let burger = 500;
    let pizza = 1200;
    let drink = 200;

    let item = prompt("Enter item (burger, pizza, drink):").toLowerCase();
    let quantity = parseInt(prompt("Enter quantity:"));

    let price = 0;

    if (item === "burger") {
        price = burger * quantity;
    } else if (item === "pizza") {
        price = pizza * quantity;
    } else if (item === "drink") {
        price = drink * quantity;
    } else {
        console.log("Invalid item");
        return;
    }

    if (price > 2000) {
        price = price - (price * 0.15);
    }

    console.log("Final Bill: " + price);
}

calculateOrder();

5- Employee Salary Calculator

function calculateSalary(hours) {
    let rate = 500;
    let salary = 0;

    if (hours > 40) {
        let overtime = hours - 40;
        salary = (40 * rate) + (overtime * rate * 1.5);
    } else {
        salary = hours * rate;
    }

    return salary;
}

for (let i = 1; i <= 3; i++) {
    let name = prompt("Enter employee name:");
    let hours = parseFloat(prompt("Enter hours worked:"));

    let finalSalary = calculateSalary(hours);

    console.log("Employee: " + name);
    console.log("Salary: " + finalSalary);
}
