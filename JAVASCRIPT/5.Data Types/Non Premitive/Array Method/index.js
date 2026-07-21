let movies =["KGF","RRR","Upendra"]
console.log(movies);
//push which helps to add data at last index
let a=movies.push("avengers")
console.log(movies);
//pop which help to remove data from last index
let b=movies.app()
console.log(movies);
//unshift which helps to add data at first index
let c = movies.unshift("pushpa")
console.log(movies);
//shift which help to remove data at first index
let d= movies.shift()
console.log(movies);
//map which help to target each element and render also which help to manipulate and return ew array
let e=movies.map((Value,index)=>console.log(value));
let nnumber=[1,2,3,4,5]
let f=Number.mao((value,index)=>value > 3)
console.log(f);
//remove unwanted element and return new array
let g=Number.filter((value,index)=>value > 3)
console.log(g);
//remmove unwanted element return first satisfied value
let h=Number.find((value,index)=>value >3)
console.log(h);
//reduce array into single value
let i=Number.reduce((prev,curr)=>{return prev+cur})
console.log(i);

//every element should match with condition
let j=Number.every((item,index)=>item>3)
console.log(j);

//Any one of the element should match with condition
let k=Number.some((item,index)=>item>3)
console.log(k);

//forin which helps to fetch index
for(const key in movies) {
    console.log(key);
}

//forof which helps to fetch vales
for(const key of movies) {
    console.log(key);  
}

//foreach which helps to fetch both index and value it does't return new array
let l=Number.foreach((value,index)=>console.log(`${index}===${value} foreach`))
let ll=Number.map((value,index)=>console.log(`${index}===${value} map`))

let m=Number.map((value,index)=>value*2)
let mm=Number.map((value,index)=>value*2)
console.log(m);
console.log(mm);

let n=Number.reverse()
console.log(n);

let o=n.sort()
console.log(n);

let p=Number.slice(0,2)
console.log(p);

let q=Number.join()
let qq=Number.join('')
let qqq=Number.join('')
console.log(q,typeof q);
console.log(qq);
console.log(qqq);
















    



