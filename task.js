function Employee(name,basicSalary,bonus,deduction) {
    let baskar= name.toUpperCase();
console.log("Name:", name);
console.log("Basic Salary:", basicSalary);
console.log("Bonus:", bonus);
console.log("Deduction:", deduction);
let totalSalary=basicSalary+bonus-deduction;
console.log("Total Salary:", totalSalary);

if(totalSalary>=50000 && totalSalary<100000) {
    console.log("Remarks: High Salary");
}

else if(totalSalary>=30000 && totalSalary<50000) {
    console.log("Remarks: Medium Salary");
}

else if(totalSalary>=0 && totalSalary<30000) {
    console.log("Remarks: Low Salary");
}

else {
    console.log("check the input");
}

}

Employee("Baskar", 45000, 5000, 2000);


function pizza(name, size, quantity) {
    console.log("Pizza Name:", name);
    console.log("Size:", size);
    console.log("Quantity:", quantity);
    let price;

    if (size === "small") {
        price = 100;
    } else if (size === "medium") {
        price = 150;
    } else if (size === "large") {
        price = 200;
    } else {
        console.log("Invalid size");
        return;
    }
    let totalPrice = price * quantity;
    console.log("Total Price:", totalPrice);

}
pizza("Margherita", "medium", 3);


let str="Welcome to Chennai";

console.log(str.split(" "));

let newstr="W e l c o m e t o C h e n n a i";
console.log(newstr);
console.log(newstr.trim());

let str="Banana";



console.log(str.toUpperCase());
console.log(str.replaceAll("a", "@"));


console.log(str);






