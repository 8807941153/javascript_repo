// primitive

// let str="Javascript";

// console.log(str,typeof(str));

let num=35; //number
let numnum=56.57; //number
let boolean=true; //boolean
let bigint= 123567890n; //bigint
let one=null; //null
let two     //undefined

console.log(num, typeof(num));
console.log(numnum, typeof(numnum))
console.log(boolean, typeof(boolean));
console.log(bigint, typeof(bigint));
console.log(one, typeof(one));
console.log(two, typeof(two));

// Non Primitive

let arr=["1", "2", "three", "4", "five"];

console.log(arr, typeof(arr));
console.log(arr[2]);
arr[2]=3;
console.log(arr);

// object

let obj={
    name:"baskar",
    role:"QA Tester",
}

console.log(obj, typeof(obj));
console.log(obj.name);
obj.name="arun", obj.role="Software developer"
console.log(obj);
obj.role="Software developer";
console.log(obj);







