// //Ananomous Function
// function(){
//     console.log("Ananomous");   
// }
// ();

//named function
function apple(){
console.log("function with expression");
}
apple()


//function with expression
const ball=function() {
    console.log("function with expression");
     
}
ball();

//immediate invoke function
(function(){
    console.log("IIFE");
    
}
());
//arrow function
const arw =()=>{
    console.log("arrow function");
}
arw();

//crring function
function add (a) {
    return function (b){
        return function (c){
             return a+b+c
        
        }
    }
}
console.log(add(2)(3)(5));