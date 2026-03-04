let products = [
    { id: 1, name: "Bánh Chưng", price: 150000 },
    { id: 2, name: "Giò Lụa", price: 180000 },
    { id: 3, name: "Cành Đào", price: 500000 },
    { id: 4, name: "Mứt Tết", price: 120000 },
    {id: 5, name: "Bao Lì Xì", price: 25000 },
    { id: 6, name: "Dưa Hấu Tết", price: 80000 },
]

let productList = document.getElementById("product-list")

for (let i = 0; i < products.length; i++) {
    let li = document.createElement("li")
    li.className = "product-item"
    li.innerHTML = `<h3>${products[i].name}</h3><p>${products[i].price} VND</p>
        <button class="delete-btn">Xóa</button>`

    let btn = li.querySelector(".delete-btn")
    btn.onclick = function() {
        let xacNhan = confirm("Bạn có chắc muốn xóa sản phẩm này?")
        if (xacNhan == true) {
            li.remove()
        }
    }
    productList.appendChild(li)
}

document.getElementById("product-form").addEventListener("submit", function(e) {
    e.preventDefault()
    let ten = document.getElementById("product-name").value
    let gia = document.getElementById("product-price").value

    let li = document.createElement("li")
    li.className = "product-item"
    li.innerHTML = `<h3>${ten}</h3><p>${gia} VND</p><button class="delete-btn">Xóa</button>`

    let btn = li.querySelector(".delete-btn")
    btn.onclick = function() {
        if (confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
           li.remove()
        }
    }
    productList.appendChild(li)
    document.getElementById("product-name").value = ""
    document.getElementById("product-price").value = ""
})
