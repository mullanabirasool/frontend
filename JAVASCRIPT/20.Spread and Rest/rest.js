let [first,second,...others]=[1,2,3,4,5]

console.log(first);
console.log(second);
console.log(others);

let users={
    name:"Alex",
    id:201,
    place:"Banglaore",
    age:28
}

const{name,id,...remaining} =users

console.log(name)
console.log(id)
console.log(remaining)




