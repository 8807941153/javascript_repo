//function declaration

function demo() {
    console.log("hi this is baskar");
    
}
demo()

detail("arthi", 25, "coimbatore")
function detail(name, age, native) {    // parameter
    console.log("my name is", name);
    console.log("my age is", age);
    console.log("my native is", native);
    }
    detail("baskar", 25, "chennai")
    detail("arun", 25, "Chennai")

    // function expression

    let electronic=function(name,price){
        console.log("I am", name, "and my cost is", price);
        
    }

    electronic("fan", 5000)
    electronic("fridge", 10000)

    // arrow function

    let movie=(name, ticket,snack,petrol,parking)=>{
        console.log("movie name is", name, "and the total expenses is", (ticket+snack+petrol+parking));
        }

        movie("leo",200,150,100,30)

        //IIFE

        (function(){
            console.log("hello hi");
            
        }) ()


    // task 1
    area(20*10)    
    function area(length, width) {
        console.log("length is", length);
        console.log(("width is", width));
        }
        area(20*10);


        // task 2

        function calculatepercentage(tamil, english, maths, science, social) {
           let percentage=(tamil+english+maths+science+social)/500*100;
           console.log("percentage:", percentage);
           }

        calculatepercentage(90, 78, 89, 90, 98);

        area(20,10)    
    function area(length, width) {
        console.log("area:", length*width);
        }
        area(20,10);






