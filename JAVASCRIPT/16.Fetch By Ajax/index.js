fetch("")
.then((res)=>console.log(res))
.then((d)=>{
    let body=document.body
    let section=document.createElement('section')
    d.map((item,index)=>{
        section.innerHTML += `
       <div class="cards">
            <img src="${item,image}" alt="" height="200px" width="200px">
            <div class="title">${item,title}</div>
            <div class="price">${item,price}</div>
            <div class="Category">${item,Category}</div>
            <div class="description">${item,Description.alice(0,100)}...</div>
        </div>  `
    })
    body.appendChild(section)
})