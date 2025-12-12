let products = [];
let cart = [];

const loadProducts = () => {
    return fetch('products.json')
        .then(response => response.json())
        .then(data => {
            products = data;
        });
};

const renderCheckout = () => {
    const checkoutList = document.getElementById('checkout-list');
    const checkoutTotal = document.getElementById('checkout-total');
    checkoutList.innerHTML = '';

    let total = 0;

    cart.forEach(item => {
        const product = products.find(p => p.id == item.product_id);
        const subtotal = product.price * item.quantity;
        total += subtotal;

        const itemDiv = document.createElement('div');
        itemDiv.classList.add('checkout-item');
        itemDiv.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div>${product.name}</div>
            <div>$${product.price}</div>
            <div>Qty: ${item.quantity}</div>
            <div>$${subtotal.toFixed(2)}</div>
        `;
        checkoutList.appendChild(itemDiv);
    });

    checkoutTotal.innerText = `Total: $${total.toFixed(2)}`;
};

const initCheckout = async () => {
    await loadProducts();
    if (localStorage.getItem('cart')) {
        cart = JSON.parse(localStorage.getItem('cart'));
    }
    renderCheckout();
};

initCheckout();
const checkBtn = document.getElementById("checkout-button");

if (checkBtn) {
    checkBtn.addEventListener("click", function () {
        alert("Order placed! Thank you!");
        localStorage.removeItem('cart');
        cart = [];
        renderCheckout(); 
    });
}
document.addEventListener('DOMContentLoaded', function () {
        const paypalOption = document.getElementById('option1');
        const upiOption = document.getElementById('option2');
        const qrSection = document.querySelector('.hidden');

        
        qrSection.style.display = 'none';

        
        paypalOption.addEventListener('change', function () {
            if (this.checked) {
                alert('Coming Soon...');
                qrSection.style.display = 'none';
            }
        });

        
        upiOption.addEventListener('change', function () {
            if (this.checked) {
                qrSection.style.display = 'block';
            }
        });
    });

