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