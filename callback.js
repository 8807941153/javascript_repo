function orderfood(input){
    setTimeout(() => {
        console.log("ordering the food");
        input()
    }, 5000);

}

function cookfood(){
    setTimeout(() => {
        console.log("cooking the food");
    }, 3000);   
}

orderfood(cookfood);

// callback hell

function brush(a){
    setTimeout(() => {
        console.log("time taken for brush 2000");
        a()
    }, 2000);
}

function bath(b){
    setTimeout(() => {
        console.log("time taken for bath 3000");
        b()
    }, 3000);
}

function breakfast(c){
    setTimeout(() => {
        console.log("time taken for breakfast 4000");
        c()
    }, 4000);           
}

function relax(d){
    setTimeout(() => {
        console.log("time taken for relax 5000");
        d()
    }, 5000);       
}

function ready(){
    setTimeout(() => {
        console.log("time taken for ready 6000");
    }, 6000);
}


brush(()=>{
    bath(()=>{
        breakfast(()=>{
            relax(ready);
}
        );
    });
}   );  

// task

function amazon(){
    setTimeout(() => {
        console.log("ordering the headphone");
    }, 5000);
}

function addtocart(){
    setTimeout(() => {
        console.log("adding the headphone to cart");
    }, 3000);

}

function payment(){
    setTimeout(() => {
        console.log("payment done");
    }, 4000);
}

function delivery(){
    setTimeout(() => {
        console.log("headphone delivered");
    }, 2000);               
}

amazon()
addtocart()
payment()
delivery()

