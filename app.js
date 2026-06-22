// =====================================
// Task 1: Student Result Checker
// =====================================

let marks = 75;

console.log("Task 1");

let result = marks >= 35 ? "Pass" : "Fail";
console.log("Result:", result);

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 75) {
    console.log("Grade B");
} else if (marks >= 60) {
    console.log("Grade C");
} else {
    console.log("No Grade");
}

// =====================================
// Task 2: Employee Bonus Calculator
// =====================================

console.log("\nTask 2");

let salary = 25000;
let bonus = salary * 0.10;
let finalSalary = salary + bonus;

console.log("Original Salary:", salary);
console.log("Bonus:", bonus);
console.log("Final Salary:", finalSalary);

// =====================================
// Task 3: User Login Validation
// =====================================

console.log("\nTask 3");

let email = "admin@gmail.com";
let password = "12345";

if (email === "admin@gmail.com" && password === "12345") {
    console.log("Login Success");
} else {
    console.log("Login Failed");
}

// =====================================
// Task 4: Product Discount Calculator
// =====================================

console.log("\nTask 4");

let price = 2000;

let finalAmount = price > 1000
    ? price - (price * 0.20)
    : price;

console.log("Final Amount:", finalAmount);

// =====================================
// Task 5: Array Product Management
// =====================================

console.log("\nTask 5");

let products = ["Laptop", "Mobile", "Mouse", "Keyboard"];

console.log("First Product:", products[0]);
console.log("Last Product:", products[products.length - 1]);
console.log("Total Products:", products.length);

// =====================================
// Task 6: Employee Object
// =====================================

console.log("\nTask 6");

let employee = {
    name: "Naveen",
    department: "Development",
    salary: 30000
};

console.log(employee);
console.log("Employee Name:", employee.name);
console.log("Salary:", employee.salary);

// =====================================
// Task 7: E-Commerce Cart Total
// =====================================

console.log("\nTask 7");

let shirt = 500;
let pant = 1000;
let shoe = 1500;

let totalBill = shirt + pant + shoe;
let discount = totalBill * 0.10;
let finalBill = totalBill - discount;

console.log("Total Bill:", totalBill);
console.log("Discount:", discount);
console.log("Final Amount:", finalBill);

// =====================================
// Task 8: Age Eligibility Checker
// =====================================

console.log("\nTask 8");

let age = 19;

if (age >= 18) {
    console.log("Eligible for Voting");
} else {
    console.log("Not Eligible");
}

// =====================================
// Task 9: Increment Decrement Practice
// =====================================

console.log("\nTask 9");

let a = 10;

a++;
console.log("After a++ :", a);

++a;
console.log("After ++a :", a);

a--;
console.log("After a-- :", a);

--a;
console.log("After --a :", a);

// =====================================
// Task 10: Mini Employee Attendance System
// =====================================

console.log("\nTask 10");

let isPresent = true;
let completedTask = true;

if (isPresent && completedTask) {
    console.log("Eligible for Salary");
} else {
    console.log("Not Eligible");
}

// =====================================
// Bonus Company-Level Task
// =====================================

console.log("\nBonus Task");

let emp = {
    id: 101,
    name: "John",
    department: "Development",
    salary: 35000,
    experience: 2
};

console.log("Employee ID :", emp.id);
console.log("Employee Name :", emp.name);
console.log("Department :", emp.department);
console.log("Salary :", emp.salary);
console.log("Experience :", emp.experience + " Years");

let empBonus = emp.salary * 0.10;
let empFinalSalary = emp.salary + empBonus;

console.log("Bonus :", empBonus);
console.log("Final Salary :", empFinalSalary);

console.log("Performance Status : Good");