for(let i = 0; i < 35; i++){
    console.log(i);
}

// sum of n number of natural numbers
let n = prompt("enter the value of N :");
n = Number.parseInt(n);
let sum = 0;
for(let i = 0; i < n;i++){
    sum = sum+(i+1);
}
console.log(sum);


//for of loop 

let name = "Yuvank Chaudhary";
for(let char of name){
    console.log("charater of name is : " + char);
}

let luckyNumber = [2,5,7,9];
for(let num of luckyNumber){
    console.log("Lucky Number :" + num);
}

//for in loop 
let obj = {
    a:1,
    b:2,
    c:3
}

for(let keys in obj){
    console.log(keys);
}
for(let value of Object.keys(obj)){
    console.log(value);
}


// for of and for in --- use

let arr = ["cat", 3,6,12,,7,88,8,6];
for(let index in arr){
    console.log(index);
}

for(let value of arr){
    console.log(value);
}


//while loop
let number_1 = Number(prompt("Enter the Number : "));
let i = 0;
while(i < number_1){
    console.log(i);
    i++;
}

//do-while loop
let number_2 = Number(prompt("Enter the Number : "));
let j = 0;
do{
    console.log(j);
    j++;
}
while(j < number_2);



//Even number from 0 to 20;

for(let i =1; i <=20 ; i++){
    if(i % 2 === 0){
        console.log(i);
    }
}

//the table of a number.
let table_num = Number(prompt("Enter number :"));
for(let i = 1; i <=10;i++){
    console.log(`${table_num} * ${i} = ${table_num*i}`);
}

//the star pattern.
const rows = 5;
for(let i = 1;i < rows;i++){
    let star = "";
    for(let j = 1;j < rows;j++){
        star =+ "*"
    }
    console.log(star);
}
