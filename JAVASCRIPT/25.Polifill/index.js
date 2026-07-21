let a= [1,2,3,4,5]
let b=a.map((item,index)=>item*2)
console.log(b)

Array.prototype.mymap=function(callback){
    let result=[]
    for(let i=0;i<this.length;i++){
       result.push(callback(this[i],i))
    }
    return result  

} 

let c=a.mymap((item,index)=>item*3)
console.log(c);
