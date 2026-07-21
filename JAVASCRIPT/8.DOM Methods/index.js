let para=document.getElementById('p1')
para.style.color='blue'
console.log(para);

let span=document.getElementsByClassName('sp1')
for (let i = 0; i < span.length; i++) {
   span[i].style.color="Orange"   
}
console.log(span)

let bold=document.getElementsByTagName('b')
for (let i = 0; i < bold.length; i++) {
    bold[i].style.color="red"
}
console.log(bold)

// let a=document.querySelector('b')
// a.style.background="purple"
// console.log(a)


let b=document.querySelectorAll('b')
for (let i = 0; i < b.length; i++) {
    b[i].style.background="black"
}
console.log(b);

