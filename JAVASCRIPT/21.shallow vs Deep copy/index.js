let user={
    name:"sudesh",
    adress:{
        city:"mysore"
    }
}
// let shallowcopy = {...user}
// user.adress.city="Mandya"
// console.log(user.adress.city,"Original")
// console.log(shallowcopy.adress.city,"shallow")

let Deepcopy = structuredClone(user)
user.adress.city="Mumbai"
console.log(user.adress.city,"Original")
console.log(Deepcopy.adress.city,"DeepCopy")




