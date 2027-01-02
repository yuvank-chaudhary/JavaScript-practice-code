function sum(x, y) {
    return x + y;
}


//A function that returns the square of a number.
function square(i){
    return i*i;
}

//A function that returns "Even" or "Odd".
function evenOdd(num){
    if(num % 2 === 0){
        return "Even";
    }else{
        return "Odd";
    }
}

let a = 3;
let b = 7;
console.log("sum of a and b is", sum(a,b));

let num = Number(prompt("Enter the number : "));
console.log("Square of "+ num + " is" , square(num));
console.log(evenOdd(7));


// Table of a number. Write this one fully yourself, with a for loop inside the function. Call it with 5 and 7.

function table(tableNum){
    for(let i = 1; i <=10 ; i++){
        console.log(`${tableNum} * ${i} = ${tableNum*i} `)
    }
};

table(7);
table(5);

