let age = prompt("what's your age ?");
age = Number.parseInt(age);
console.log(typeof (age));
console.log(`your are ${age} Year old`);



console.log("you can",age > 18? "drive":"not drive");


// if , if-else , else if.................

if (age < 18 && age > 0) {
    console.log("you are Teenager");
} else if (age >= 18 && age <= 100) {
    console.log("you are adult person")
} else {
    console.log("this is not a vailed age");
}

// switch statement

let marks = Number(prompt("Enter your marks : "));

switch (true) {
    case marks > 90:
        console.log("Grade A");
        break;
    case marks > 80:
    console.log("Grade B");
    break;
    case marks > 70:
    console.log("Grade C");
    break;
}
