
Promise.resolve("Hello")
.then((res)=>console.log(res))

Promise.reject("bye")
.catch((err)=>console.log(err))

let p1=Promise.resolve("Maths")
let p2=Promise.resolve("Physics")
let p3=Promise.resolve("Chemistry")
let p4=Promise.reject("biology")

//ALL
Promise.all([p1,p2,p3,p4])
.then((res)=>console.log(res))

//ALL settled
Promise.allSettled([p1,p2,p3,p4])
.then((res)=>console.log(res))
.catch((err)=>console.log(err))

//Any
Promise.any([p3,p4])
.then((res)=>console.log(res))


//Race
let p11 = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        console.log("second person")  
    },2000)
})

let p22 =new Promise((resolve,reject)=>{
 setTimeout(()=>{
    console.log("first Person");  
 },3000)
})

Promise.race([p11,p22])
    .then((res)=>console.log(res))
    