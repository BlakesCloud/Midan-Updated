let openShopping = document.querySelector('.shopping');
let closeShopping = document.querySelector('.closeShopping');
let list = document.querySelector('.list');
let listCard = document.querySelector('.listCard');
let body = document.querySelector('body');
let total = document.querySelector('.total');
let quantity = document.querySelector('.quantity');

openShopping.addEventListener('click', ()=>{
    body.classList.add('active');
})
closeShopping.addEventListener('click', ()=>{
    body.classList.remove('active');
})

let products = [
    {
        id: 1,
        name: 'DRESS',
        image: '24.JPG',
        price: 1200
    },
    {
        id: 2,
        name: 'SKIRT SET',
        image: '18.JPG',
        price: 1200
    },
    {
        id: 3,
        name: 'SHRUGS',
        image: '23.JPG',
        price: 2200
    },
    {
        id: 4,
        name: 'SCARF COMBO',
        image: '14.JPG',
        price: 1200
    },
    {
        id: 5,
        name: 'BI-COLORED SCARF',
        image: '15.JPG',
        price: 3200
    },
    {
        id: 6,
        name: 'MULTI COLORED SCARF',
        image: '12.JPG',
        price: 1200
    },{
        id: 1,
        name: 'SINGLE COLORED BEANIE',
        image: '9.JPG',
        price: 1200
    },
    {
        id: 2,
        name: 'TOTE BAG',
        image: '20.JPG',
        price: 1200
    },
    {
        id: 3,
        name: 'BICOLORED BEANIE',
        image: '8.JPG',
        price: 2200
    },
    {
        id: 4,
        name: 'SLEEVELESS TOP',
        image: '16.JPG',
        price: 1200
    },
    {
        id: 5,
        name: 'SPECTRUM HAT',
        image: '25.JPG',
        price: 3200
    },
    {
        id: 6,
        name: 'SPECTRUM CROPTOP',
        image: '21.JPG',
        price: 1200
    }
    
    
];
let listCards  = [];
function initApp(){
    products.forEach((value, key) =>{
        let newDiv = document.createElement('div');
        newDiv.classList.add('item');
        newDiv.innerHTML = `
            <img src="image/${value.image}">
            <div class="title">${value.name}</div>
            <div class="price">${value.price.toLocaleString()}</div>
            <button onclick="addToCard(${key})">Add To Cart</button>`;
        list.appendChild(newDiv);
    })
}
initApp();
function addToCard(key){
    if(listCards[key] == null){
        // copy product form list to list card
        listCards[key] = JSON.parse(JSON.stringify(products[key]));
        listCards[key].quantity = 1;
    }
    reloadCard();
}
function reloadCard(){
    listCard.innerHTML = '';
    let count = 0;
    let totalPrice = 0;
    listCards.forEach((value, key)=>{
        totalPrice = totalPrice + value.price;
        count = count + value.quantity;
        if(value != null){
            let newDiv = document.createElement('li');
            newDiv.innerHTML = `
                <div><img src="image/${value.image}"/></div>
                <div>${value.name}</div>
                <div>${value.price.toLocaleString()}</div>
                <div>
                    <button onclick="changeQuantity(${key}, ${value.quantity - 1})">-</button>
                    <div class="count">${value.quantity}</div>
                    <button onclick="changeQuantity(${key}, ${value.quantity + 1})">+</button>
                </div>`;
                listCard.appendChild(newDiv);
        }
    })
    total.innerText = totalPrice.toLocaleString();
    quantity.innerText = count;
}
function changeQuantity(key, quantity){
    if(quantity == 0){
        delete listCards[key];
    }else{
        listCards[key].quantity = quantity;
        listCards[key].price = quantity * products[key].price;
    }
    reloadCard();
}