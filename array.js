let one=["one", "2", "3", "4", "five"]

console.log(one);
console.log(one(4));
one[4]="five"
console.log(one);


let fruit=["apple", "banana", "orange", "grapes", "mango"];

fruit.push("watermelon");
console.log(fruit);

fruit.pop();
console.log(fruit);

fruit.shift();
console.log(fruit);

fruit.unshift("kiwi");
console.log(fruit);

fruit.splice(2, 0, "cherry")
console.log(fruit);
fruit.splice(4,1)
console.log(fruit);
fruit.splice(1,1,"strawberry");
console.log(fruit);

console.log(fruit.includes("cherry"));
console.log(fruit.reverse());
console.log(fruit.sort());
console.log(fruit.reverse());


let arr=[1,1,2,3,4,5,1,6]

console.log(arr.indexOf(1));
console.log(arr.lastIndexOf(2));

console.log(fruit.concat(arr));

// task

let str="playwrght";
console.log(str.slice(-3));

let str1="chennai city center";
console.log(str1.replaceAll("c", "C"));

let str2="hi i am javascript";
console.log(str2.split(""));

let newstr="     hi    i     am    javascript     "
console.log(newstr);
console.log(newstr.trim());


let arr1=[10, 20];

arr1.push(30);
console.log(arr1);

arr1.pop()
console.log(arr1);

arr1.unshift(5);
console.log(arr1);

arr1.shift();
console.log(arr1);


let str3="Baskar";
console.log(str3.split("").reverse().join(""));

let str4="kaavs";
let rev=str4.split("").reverse().join("");


if (str4==rev)     {
    console.log("palindrome");
    
}

else{
    console.log("Not a palindrome");
    
}
