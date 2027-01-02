// use logical operator to find the age of user in between 10 to 20;
let age = Number(prompt("Enter your age :"));
if(age >= 10 && age <=20){
    console.log("the age of user is between 10 to 20 year");
}else{
    console.log("user age is not in between 10 to 20 years")
}

//Take an age and say whether the person can vote (18 or above).
if(age >= 18){
    console.log("you can vote");
}else{
    console.log("you can't vote");
}

// WAP to find wather the number is divisible by  2 and 3 or not
let num = Number(prompt("Enter number you want to check :"));
if(num % 2 == 0 && num % 3 == 0){
    console.log("Number is divisible by both 2 and 3");
}else if(num % 2 == 0 && num % 3 !== 0){
    console.log("Number is divisible by 2 only");
}else if(num % 2 !== 0 && num % 3 == 0){
    console.log("Number is divisible by 3 only");
}else{
    console.log("Number is divisible by neither 2 nor 3");
}

//Check whether a number is positive, negative or zero.
if(num > 0){
    console.log("number is positive");
}else if(num == 0){
    console.log("number is Zero");
}else{
    console.log("number is negitive");
}

//Find the larger of two numbers, and also handle the case where they're equal.
let number_1 = Number(prompt("Entr first number :"));
let number_2 = Number(prompt("Entr second number :"));

if(number_1 > number_2){
    console.log(`${number_1} is larger`);
}else if(number_1 < number_2){
    console.log(`${number_2} is larger`);
}else{
    console.log("both number is equal");
}

//Check whether a number is divisible by both 3 and 5.
let check_num = Number(prompt("Enter number you want to check :"));
if(check_num % 3 == 0 && check_num % 5 == 0){
    console.log("Number is divisible by both 3 and 5");
}else if(check_num % 3 == 0 && check_num % 5 !== 0){
    console.log("Number is divisible by 3 only");
}else if(check_num % 3 !== 0 && check_num % 5 == 0){
    console.log("Number is divisible by 5 only");
}else{
    console.log("Number is divisible by neither 3 nor 5");
}

//Take marks (0 to 100) and print a grade. Show "Invalid marks" for anything outside that range.
let marks = Number(prompt("Enter your marks :"));
switch(true){
    case marks > 100:
        console.log("invalid Marks");
        break;
    case marks >= 90 && marks <= 100:
        console.log("Grade A");
        break;
    case marks >= 80 && marks < 90:
        console.log("Grade B");
        break;
    case marks >= 70 && marks < 80:
        console.log("Grade C");
        break;
}

//Check whether a year is a leap year.
let year = Number(prompt("Enter the Year"));
if(year % 4 === 0 && year % 100 !== 0 || year % 400 === 0){
    console.log("year is leap year");
}else{
    console.log("year is not a leap year");
}

//Take three sides and say whether the triangle is equilateral, isosceles or scalene.
let side_1 = Number("Enter length of first side fo triangle :");
let side_2 = Number("Enter length of Second side fo triangle :");
let side_3 = Number("Enter length of Third side fo triangle :");

if(side_1 === side_2 &&  side_2 === side_3){
    console.log("Equilateral Triangle");
}else if((side_1 === side_2 && side_2!== side_3 )|| (side_1 !== side_2 && side_2 === side_3) ||( side_2 !== side_1 && side_1 === side_3)){
    console.log("Isosceles Triangle");
}else{
    console.log("Scalene Triangle");
}

