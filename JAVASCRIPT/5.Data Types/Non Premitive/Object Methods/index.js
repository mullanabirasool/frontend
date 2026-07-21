let emp={
    name:"Nabi",
    age:30,
    salary:50000,
}
Object.seal(emp);//this will prevent adding or deleting properties from the emp object
Object.freeze(emp);//This will delete the age property from the emp object but allows modification of existing properties
delete emp.age;//this will delete the age property from the emp object
emp.name="Nabi rasool";
emp.designation="software Engineer";
console.log(emp);

console.log(Object.keys(emp));
console.log(Object.values(emp));
console.log(Object,entries(emp));
console.log(Object.isFrozen(emp));
console.log((Object.isSealed));


let student ={
    sName:"Nabi",
    sAge:24,
    sId:201,
    sPassword:"Nab123"
}

let b=Object.fromEntries(
    Object.entries(student).filter(([key])=>key !=="sPassword")
)
console.log(b)


let person={
    name:"Nabi",
    city:"Kurnool"
}

function greeting(greet){
    console.log(`${greet} my name is ${this.name} and I am from ${this.city}`);
}
greeting.call(person,"Hii")
greeting.apply(person,["Hello"])

const greetbind=greeting.bind(person,"Hey")
greetbind()

