let job =false;
let pro = new Promise((resolve,reject)=>{
    if (job) {
        resolve("I got job")    
    }
    else{
        reject("NO still  i am trying")
    }

})
.then((res)=>console.log(res))
.catch((err)=>console.log(err))
.finally(()=>console.log("finally"))
