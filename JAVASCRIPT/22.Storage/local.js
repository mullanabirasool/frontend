
localStorage.setItem('volume', 33);
localStorage.setItem('Playing', true);

localStorage.removeItem('Playing');


let volume = localStorage.getItem('volume');   
let Playing = localStorage.getItem('Playing'); 


document.write(`${volume}  ${Playing}`)

