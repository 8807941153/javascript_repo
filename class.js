class detail {

    name="baskar"             // properties
    role="QA Anaylyst"
    exp=5

    demo(){                    // method
        console.log("my name is", this.name,"i have", this.exp,"years of exp in",this.role);
        
    }
}

let one=new detail();          //object creation
one.demo()

let two=new detail();
console.log(two.name);
console.log(two.role);
console.log(two.exp);


class Movie{

    constructor(name,actname,actressname){
        this.name=name;
        this.actname=actname;
        this.actressname=actressname;
    }

    onee(){
        console.log("movie name is",this.name);
        
    }
    twoo(){
        console.log("actor and actress name is",this.actname,this.actressname);
    }
}

let movie1=new Movie("leo","vijay","trisha");

movie1.onee();
movie1.twoo();

// task

class Students{

    constructor(name,section){
        this.name=name;
        this.section=section;
    }

    details(){
        console.log("my name is", this.name, "my section is", this.section);
        
    }

    percentage(tamil,english,maths,science,social){
        console.log(this.percentage);
        this.percentage=(tamil+english+maths+science+social)/5;
        console.log("my percentage is", this.percentage);
        

    }    
}

let student1=new Students("shalu","A");
student1.details();
student1.percentage(85,90,95,80,75);

