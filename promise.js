function goshop() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let go=true
            if(go){
                resolve("going for shopping");
            }
            else{
                reject("not going for shopping");
            }
        },3500);
    });
}

function shopping() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let shop=false
            if(shop){
                resolve("doing shopping");
            }
            else{
                reject("not started shopping");
            }
        },5000);
    });
}

function backshop() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let back=false
            if(back){
                resolve("going back from shopping");
            }
            else{
                reject("not going back from shopping");
            }
        },2500);
    });
}

// goshop().then((el)=> {console.log(el);return shopping()})
   //     .then   ((el)=> {console.log(el);return backshop()})
      //  .then((el)=>{console.log(el);console.log("Happy shopping")})
        //.catch((err)=>{console.log("ERROR:",err)})



async function demo(){
    try {
        const a=await goshop();
        console.log(a);
        const b=await shopping();
        console.log(b);
        const c=await backshop();
        console.log(c);
    }

    
    catch(err){
        console.log("ERROR:", err);
    }
}

demo()  
        