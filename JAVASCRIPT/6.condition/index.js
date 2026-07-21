//if return true when condition is satisfied
let a=18;
if (a>=18) {
 console.log("Eligible for voting");   
}

//if-else when if condition is false that time else part will execute
let b=11;
if (b%2 ==0) {
    console.log("Even Number"); 
} else {
    console.log("odd Number");
}

//else if condition is used when multiple conditions will be there
let score=90;
if (score >= 90){
console.log("Best player");
}  
else if (score === 70){
    console.log("average player");
}
else{
console.log("worst player");

}

//first it will check the condition
// let n=1;
// while (n<=5) {
//     console.log(n);
//     n++;   
// }
//do while first it will execute after check the condition
let i=5;
do {
    console.log(i);
    i++;
} while (i<=10);

//for loop 
let movies=["KGF","RRR","VAAZHA"]
for (let i = 0; i < movies.length; i++) {
    console.log(movies[i]);    
}
let m = movies.map((item,index)=>console.log(item))

let l=movies.forEach((item,index)=>{
    console.log(item);
})

   