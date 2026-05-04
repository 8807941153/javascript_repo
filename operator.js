//arithmetic operator

function arithmetic(){
    let a=10;
    let b=5;
    console.log(a+b);
    console.log(a-b);
    console.log(a*b);
    console.log(a/b);
    console.log(a%b);
    console.log(a**b);



    //a++ //add one value //post increment
    //b-- // subract one value // pre increment
    
    //++a //pre increment
    //--b //post increment

console.log(a++);
console.log(a);

console.log((++a));
    
    }

arithmetic()

// assignment

function assignment(){
    let a=10;
    let b=5;

    console.log(a+=b);
    console.log(a-=b);
    console.log(a*=b);
    console.log(a/=b);
    console.log(a&=b);
    console.log((a**=b));
    
    }
    assignment()

    // equality 

    function equality() {

        let a=10
        let b=20
        let c=10
        let d="20"

        console.log(a==b);   //false
        console.log(a==c);   //true
        console.log(b==d);   //true

        console.log(a===b);   //false
        console.log(a===c);   //true
        console.log(b===d);   //false   

        console.log(a!=b);    //false
        console.log(a!=c);    //true
        console.log(b!=d);

        console.log(a!==b);
        console.log(a!==c);
        console.log(b!==d);
        
        }

        equality()

        // comparioson 

        function comparioson(){
            let a=10;
            let b=5;
            let c=15;
            let d=20;

            console.log(a>b);
            console.log(a<b);
            console.log(c>=b);
            console.log(d<=b);
            
            }

            comparioson()

            // logical

            function logical(){
                let a=10;
                let b=5;
                let c=20;

                console.log(a>b && a==c);   // false
                console.log(a<c && b==c);   // false
                console.log(b<c && c==a);   // false

                console.log(a>b || a===c);  
                console.log(a<c || b===a);
                console.log(b<c || b===c);
                
                
                
                
                }

                logical()

                // ternary

                // let age=52;

                // let result=(age>=18) ? "Adult": "Child";

                // console.log(result);

                // task

                let marks=100;

                let result=(marks>=35) ? "pass": "fail";
                
                console.log(result);
                
                