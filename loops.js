// for

for (let i=0; i<=10; i++) {
    console.log(i);
}

let x=0;

for (let i=1; i<=10; i++) {
    x+=i // x=x+1 ==> 0+1=1, 1+2=3, 3+3=6
    // console.log(x);
    
}
console.log(x);

let arr=["one", "two", "three", "four", "five"]

for(let i=0; i<=4; i++) {
    console.log(i);
}

let str="javascript";
let rev=""

for (let i=0; i<str.length; i++) {
    rev+=str[i]   // rev=rev+str[i] ==> +j=j, =>j+a=ja  =>ja+v=jav
    // console.log(rev);
}
console.log(rev);


// while loop

let i=1;

while (i<=10) {
    console.log(i);
    i++;
}

let num=[23,45,67,89,893,34,56,78,90];
let y=0;

while(num[y]!=56){
    console.log(num[y]);
    y++;
}

// do while loop

let z=1;

do{
    console.log(z);
    z++;
}
while(z<=10)

    // for in

let obj={
    name:"shalu",
    age:23,
    percentage:"85%"
}

for(let i in obj) {
    console.log(i);
    console.log(obj[i]);
    console.log();
    console.log(i,"-", obj[i]);
    
    
    
}

// for of

let pet=["dog", "cat", "rabbit", "hamster"]

for(let i of pet){
    console.log(i);
    
}

// for each

let day=["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"]

day.forEach((val,index,array) => {
    console.log(val); 
})
    


// task
let str1="shalu";
let rev1=""

for (let i=0; i<str1.length; i++) {
        rev1+=str1[i]   // rev=rev1+str[i]==> +s=s, =>s+h=sh
        
    }
    console.log(str1.split("").reverse().join(""));

// task 2

let str2="my name is shalu";
let rev2=""    

for (let i=0; i<str2.length; i++) {
    rev2+=str2[i]   // rev=rev2+str[i]==> +m=m, =>m+y=my
}
console.log(str2.split("").reverse().join(""));
// console.log(str2.split(" ").reverse().join(" "));


// task 3

let number=[23,45,67,89,893,35,56,78,90]
let h=1;

while(number[h]!=35){
    console.log(number[h]);
    h++;
}

let pattern="";

for (let i=1; i<=5; i++) {
    pattern+="*";
    console.log(pattern);
}





let multiplication=1;

for (let i=1; i<=10; i++) {
    multiplication*=i; // multiplication=multiplication*i ==> 1*1=1, 1*2=2, 2*3=6
    // console.log(multiplication);
}
console.log("Multiplication:", multiplication);