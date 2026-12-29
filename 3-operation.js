//operators
let num1 = 23;
let num2 = 44;
// Arithmetic operators

console.log("a + b = ", num1+num2);
console.log("a - b = ", num1-num2);
console.log("a * b = ", num1*num2);
console.log("a / b = ", num1/num2);
console.log("a % b = ", num1%num2); //Modulus
console.log("a ** b = ", num1**num2);//power
console.log("--a = ", --num1);
console.log("a--= ", num1--);
console.log("++a = ", ++num1);
console.log("a++ = ", num1++);
console.log("opposite of Ture is ", !true ); //! = NOT operators

// Assignment operators
console.log("a = a + 8" , num1 +=8);
console.log("a = a - 8" , num1 -=8);
console.log("a = a * 8" , num1 *=8);
console.log("a = a / 8" , num1 /=8);
console.log("a = a % 8" , num1 %=8);
console.log("a = a ** 8" , num1 **=8);

let a = 3;
let b = 5;

// Comparison operators
console.log(a == b);
console.log(a === b);
console.log(a != b);
console.log(a !== b);
console.log(a > b);
console.log(a < b);
console.log(a >= b);
console.log(a <= b);

let age = 17;
const status1 = age >= 18? "Adult":"Minor";
console.log(status1);

//Logical operators
let marks =44;
if(marks >= 33 && marks <= 100){  //&& = AND operators (both condition is true)
    console.log("Pass");
}else{
    console.log("fail");
}



// Take a number with Number(prompt("Enter a number")) and print even or odd.
let check_EvenOdd = Number(prompt("Enter a number"));

if(check_EvenOdd % 2 == 0){
    console.log(`${check_EvenOdd} is Even number`);
}else{
    console.log(`${check_EvenOdd} is Odd number`);
}

//Guess, then run: console.log(5 == "5"); and console.log(5 === "5");

console.log("5" == 5); // true
console.log("5" === 5); // flase beacuse === compare the datatype also
