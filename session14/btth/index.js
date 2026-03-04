let products = [
    {
        name: "Bánh chưng thanh khúc",
        price: 150,
    },
    {
        name: "giò",
        price: 180,
    },
    {
        name: "cành đào",
        price: 500,
    },
    {
        name: "mứt tết",
        price: 120,
    },
    {
        name: "lì xì may mắn",
        price: 150,
    },
    {
        name: "dưa hầu",
        price: 60.000,
    },
];
function renderProducts(){
    let html="";
    for (let i = 0; i < products.length; i++) {
        html+= ` <div class="product-card">
                <img src="/img/banhchung.webp" alt="">
                <h3>${products[i].name}</h3>
                <p class="price">${products[i].price}đ</p>
                <button class="btn-add" onclick="addToCart(${i})">Thêm vào giỏ</button>
            </div>`
    }
    document.getElementById("product-list").innerHTML =html;
}
renderProducts();

let cart = [];

function addToCart(index) {
    let product = products[index];
    let existing = cart.find(item => item.name === product.name);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ name: product.name, price: product.price, quantity: 1 });
    }
    renderCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    renderCart();
}

function renderCart() {
    let str = "";
    for (let i = 0; i < cart.length; i++) {
        str =
            str +
            ` <li>
                        <span class="cart-item-name">${cart[i].name}</span>
                        <div>
                            <span class="cart-item-price">${cart[i].price}</span>
                            <button class="btn-remove">X</button>
                        </div>
                    </li>`;
    }
    document.getElementById("cart-list").innerHTML = str;
}
renderCart();
