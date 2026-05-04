setTimeout(() => {
    console.log("hello world");
} , 3000);   //milliseconds

function set(){
    console.log("welcoe to chennai");
}
set()

function brush(){
    setTimeout(() => {
        console.log("time taken for brush 2000");
    }, 2000);
}

function bath(){
    setTimeout(() => {
        console.log("time taken for bath 3000");
    }, 3000);
}

function breakfast(){
    setTimeout(() => {
        console.log("time taken for breakfast 4000");
    }, 4000);           
}

function relax(){
    setTimeout(() => {
        console.log("time taken for relax 5000");
    }, 5000);       
}

function ready(){
    setTimeout(() => {
        console.log("time taken for ready 6000");
    }, 6000);
}

brush();
bath();
breakfast();
relax();
ready();
        

// task

function amazon(a){
    setTimeout(() => {
        console.log("ordering the headphone");
        a()
    }, 5000);
}

function addtocart(b){
    setTimeout(() => {
        console.log("adding the headphone to cart");
        b()
    }, 3000);

}

function payment(c){
    setTimeout(() => {
        console.log("payment done");
        c()
    }, 4000);
}

function delivery(){
    setTimeout(() => {
        console.log("headphone delivered");
    }, 2000);               
}

amazon(()=>{
    addtocart(()=>{
        payment(delivery)
    })
})


