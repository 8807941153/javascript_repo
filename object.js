let demo={
    name:"baskar",
    age:28
}

    console.log(demo);
    console.log(demo.name);
    demo.age=29;
    console.log(demo);
    
    
    let company = [
    "Zenv",   //0
    2026,      //1
    ["Chennai","Coimbatore","Bangalore"],   //2
    {             
        department: "QA",
        employees: [
            { name: "Shalini", role: "Test Engineer", skills: ["Playwright", "Javascript", "API Testing"] },
            { name: "Rudra", role: "QA Analyst", skills: ["Java", "Selenium", "Rest API"] }
        ]
    },    //3
    [          
        { project: "AutoShop360", status: "Ongoing" },
        { project: "QuickCart", status: "Completed" }
    ]       //4
];

console.log(company[3].employees[1].skills[1]);
console.log(company[4][1].status);
console.log(company[2][1]);

    
    
