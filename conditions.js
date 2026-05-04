// if

let age=16;

if(age>18) {
    console.log("can be able to access gpay");
    
}

else{
    console.log("cannot be able to access gpay");
    
}

// task

let marks=33;

if(marks>35) {
    console.log("pass mark");
    
}

else{
    console.log("Fail mark");
    
}

// task 

// function checkOddEven(number){

   // if(number%2===0){
     //   console.log(number+ "is Even number");
        
    // }

    // else{
       // console.log(number+ "is Odd number");
        
    // }
// }

// checkOddEven(11);

let number=11;

if(number%2===0){
    console.log(number+ " is even");
    
}

else{
    console.log(number+ " is odd");
    
}


let a=70;

if(a>0 && a<=5){
    console.log("rhymes");
    
}
else if(a>5 && a<=20){
    console.log("cartons");
    
}

else if(a>20 && a<=40){
    console.log("books");
    
}

else if(a>40 && a<=60){
    console.log("news");
    
}

else if(a>60 && a<=80){
    console.log("old songs");
    
}

else{
    console.log("check the input");
    
}

//switch

let pet="dog";

switch(pet){
    case "cat":
        console.log("my pet is cat");
        break;
    case "rabbit":
        console.log("my pet is rabbit");
        break;
    case "duck":
        console.log("my per is duck");
        break;
    case "dog":
        console.log("my pet is dog");
        break;
    default:
        console.log("I dont have pets");
        
                    
            
}

//task

let x=10;
let y=5;
let z=20;

switch(addition){
    case "+":
        console.log("the addition of x and y is "+ (x+y));
        break;
    case "-":
        console.log("the subraction of x and z is "+ (x-z));
        break;
    case "/":
        console.log("the division of y and z is "+ (y/z));
        break;
    default:
        console.log("invalid input");
}

// task

function student(name, age, tamil, english, maths, science, social) {
    console.log("my name is", name);
    console.log("my age is", age);
    console.log("my marks in Tamil are", tamil);
    console.log("my marks in English are", english);
    console.log("my marks in Maths are", maths);
    console.log("my marks in Science are", science);
    console.log("my marks in Social are", social);
}

student("Shalini", 20, 85, 90, 78, 92, 88);

let name="Shalini";
console.log(name.toUpperCase());

let age=15;
console.log("my age is", age);

function calculatepercentage(tamil, english, maths, science, social) {
let percentage=(tamil+english+maths+science+social)/500*100;
console.log("percentage:", percentage);
}
calculatepercentage(85, 90, 78, 92, 88)

let a=36;

if(a>0 && a<=35){
    console.log("Fail");
    
}
else if(a>36 && a<=50){
    console.log("Average");
    
}

else if(a>51 && a<=60){
    console.log("Good");
    
}

else if(a>61 && a<=80){
    console.log("Very Good");
    
}

else if(a>81 && a<=100){
    console.log("Encellent");
    
}

else{
    console.log("check the input");
    
}


// let x=10;
// let y=5;
// let z=20;

switch(addition){
    case "+":
        console.log(z+y);
        break;
    case "-":
        console.log(z-y);
        break;
    case "/":
        console.log(y-z);
        break;
    default:
        console.log("invalid input");
}


function student(name, age, tamil, english, maths, science, social) {
let baskar= name.toUpperCase();
console.log("Name:", name);

console.log("Age", age);
let total=tamil+english+maths+science+social;
console.log("Total", total);
let percentage=total/5;
console.log("percentage:", percentage, "%");

if (percentage>=90 && percentage<=100) {
    console.log("Remarks: Excellent");
}

else if (percentage>=80 && percentage<90) {
    console.log("Remarks: very good");
}

else if (percentage>=60 && percentage<80) {
    console.log("Remarks: good");
}

else if (percentage>=35 && percentage<60) {
    console.log("Remarks: average");
}

else if (percentage>=0 && percentage<35) {
    console.log("Remarks: fail");
}
else {
    console.log("check the input");
}

}

student ("Baskar", 20, 85, 90, 78, 92, 88);


function Employee(name,basicSalary,bonus,deduction) {
    let baskar= name.toUpperCase();
console.log("Name:", name);

let salary= basicSalary


}