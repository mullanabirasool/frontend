console.log("start");
var a=100;
function x() {
    var b=200;
    function y() {
        console.log(b);
        var c=300;
        console.log(c); 
        console.log(a);      
    }
    return y
}
x()()
console.log("end");

