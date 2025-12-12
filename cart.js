document.addEventListener('DOMContentLoaded', function () {
let iconCart = document.querySelector('.tcart');
let closeCart = document.querySelector('.closebtn');
let body = document.querySelector('body');
let listProductHTML = document.querySelector('.icontents');
let listCartHTML = document.querySelector('.cartitem');
let iconCartSpan = document.querySelector('.tcart span');

let listProducts = [];
let carts = [];
iconCart.addEventListener('click', () => {
    body.classList.toggle('showCart')
})
closeCart.addEventListener('click', () =>{
    body.classList.toggle('showCart')
})
const  addDataToHTML = () => {
    listProductHTML.innerHTML = '';
    if(listProducts.length > 0){
        listProducts.forEach(product => {
            let newProduct = document.createElement('div');
            newProduct.classList.add('int');
            newProduct.dataset.id = product.id;
            newProduct.innerHTML = `
            <img src = "${product.image}" class ="intimg">
                     <div class = "int1txt">${product.name}<br><p class = "subtxt">$${product.price}</p>
                     </div>
                     <div class="cartdiv"><button class ="cartbtn">Add to Cart</p></button></div>`;

                     listProductHTML.appendChild(newProduct);
        })
    }
}
listProductHTML.addEventListener('click', (event) => {
    let positionClick = event.target;
    if(positionClick.classList.contains('cartbtn')){
        let product_id = positionClick.closest('.int').dataset.id;
        addToCart(product_id);
    }
})
const addToCart = (product_id) => {
    let positionThisProductInCart = carts.findIndex((value) => value.product_id == product_id);
    if(carts.length <= 0){
        carts = [{
            product_id: product_id,
            quantity: 1
        }]
        
    }
    else if(positionThisProductInCart < 0){
         carts.push({
            product_id: product_id,
            quantity: 1
         });
    }
    else{
        carts[positionThisProductInCart].quantity = carts[positionThisProductInCart].quantity +1;
    }
    addToCartHTML();
    addCartToMemory();
}
const addCartToMemory = () => {
    localStorage.setItem('cart' , JSON.stringify(carts));
}
const addToCartHTML = () => {
    listCartHTML.innerHTML = '';
    let totalQuantity = 0;
    let totalPrice = 0;
    if(carts.length > 0){
        carts.forEach(cart => {
            totalQuantity = totalQuantity + cart.quantity;
            let newCart = document.createElement('div');
            newCart.classList.add('item');
            newCart.dataset.id = cart.product_id;
            let positionProduct = listProducts.findIndex((value) => value.id == cart.product_id);
            let info = listProducts[positionProduct];
            totalPrice += info.price * cart.quantity;
            newCart.innerHTML = `<div class = "cartimg">
                                   <img src ="${info.image}" alt = "">
                              </div>
                              <div class = "cartname">${info.name}</div>
                              <div class = "cartprice">$${info.price * cart.quantity}</div>
                              <div class ="quant">
                                    <span class = "minus">-</span>
                                    <span class = "amount">${cart.quantity}</span>
                                    <span class = "plus">+</span>
                              </div>`;
                        listCartHTML.appendChild(newCart);
        });
        const totalDisplay = document.createElement('div');
        totalDisplay.classList.add('carttotal');
        totalDisplay.innerHTML = `
            <hr>
            <div style="text-align: right; padding: 10px 15px; font-weight: bold;">
                Total: $${totalPrice.toFixed(2)}
            </div>`;
        listCartHTML.appendChild(totalDisplay);
    }
    iconCartSpan.innerHTML = totalQuantity;
};
listCartHTML.addEventListener('click', (event)=> {
    let positionClick = event.target;
    if(positionClick.classList.contains('minus')|| positionClick.classList.contains('plus')){
        let product_id = positionClick.parentElement.parentElement.dataset.id;
        let type = 'minus';
        if(positionClick.classList.contains('plus')){
            type = 'plus';
        }
        changeQuantity(product_id, type);
    }
})
    const changeQuantity = (product_id, type) => {
        let positionItemInCart = carts.findIndex((value)=> value.product_id == product_id)
        if(positionItemInCart >= 0){
            switch (type) {
                case 'plus':
                    carts[positionItemInCart].quantity = carts[positionItemInCart].quantity + 1;
                    break;
            
                default:
                    let valueChange = carts[positionItemInCart].quantity - 1;
                    if(valueChange > 0){
                        carts[positionItemInCart].quantity = valueChange;
                    }else{
                        carts.splice(positionItemInCart, 1);
                    }
                    break;
            }
        }
        addCartToMemory();
        addToCartHTML();
    }

const initApp = () => {
    fetch('products.json')
    .then(response => response.json())
    .then(data =>{
        listProducts = data;
        addDataToHTML();

        if(localStorage.getItem('cart')){
            carts = JSON.parse(localStorage.getItem('cart'));
            addToCartHTML();
        }
    })
}

initApp();
const checkoutBtn = document.querySelector('.checkbtn');
console.log('Checkout button found:', checkoutBtn);

checkoutBtn.addEventListener('click', () => {
    window.location.href = 'checkout.html';
});

});