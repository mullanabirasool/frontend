async function fetchProducts() {
    let data = await fetch("https://fakestoreapi.com/products");
    let finaldata = await data.json();
    console.log(finaldata);

    let body = document.body;
    let section = document.createElement('section'); // fixed typo

    finaldata.map((item, index) => {
        section.innerHTML += `
        <div class="cards">
            <img src="${item.image}" alt="Product Image" height="200px" width="200px">
            <div class="title">${item.title}</div>
            <div class="price">$${item.price}</div>
            <div class="category">${item.category}</div>
            <div class="description">${item.description.substring(0,100)}...</div>
        </div>      
        `;
    });

    body.appendChild(section);
}

fetchProducts();
