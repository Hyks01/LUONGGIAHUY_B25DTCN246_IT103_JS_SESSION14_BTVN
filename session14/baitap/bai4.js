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
    let giaDinhDang = Number(products[i].price).toLocaleString("vi-VN")
    li.innerHTML = `<h3>${products[i].name}</h3>
        <p class="price">${giaDinhDang} VND</p>
        <button class="edit-price-btn">Sửa giá</button>
        <button class="delete-btn">Xóa</button>`

    li.querySelector(".delete-btn").onclick = function() {
        let xacNhan = confirm("Bạn có chắc muốn xóa sản phẩm này?")
        if (xacNhan == true) {
            li.remove()
        }
    }

    li.querySelector(".edit-price-btn").onclick = function() {
        let giaNew = prompt("Nhập giá mới (VND):")
        if (giaNew != null && giaNew != "") {
            let giaMoi = Number(giaNew).toLocaleString("vi-VN")
            li.querySelector(".price").textContent = giaMoi + " VND"
        }
    }
    productList.appendChild(li)
}

document.getElementById("product-form").addEventListener("submit", function(e) {
    e.preventDefault()
    let ten = document.getElementById("product-name").value
    let gia = document.getElementById("product-price").value
    let giaDinhDang = Number(gia).toLocaleString("vi-VN")

    let li = document.createElement("li")
    li.className = "product-item"
    li.innerHTML = `<h3>${ten}</h3>
        <p class="price">${giaDinhDang} VND</p>
        <button class="edit-price-btn">Sửa giá</button>
        <button class="delete-btn">Xóa</button>`

    li.querySelector(".delete-btn").onclick = function() {
        if (confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
            li.remove()
        }
    }
    li.querySelector(".edit-price-btn").onclick = function() {
        let giaNew = prompt("Nhập giá mới (VND):")
        if (giaNew != null && giaNew != "") {
           li.querySelector(".price").textContent = Number(giaNew).toLocaleString("vi-VN") + " VND"
        }
    }
    productList.appendChild(li)
    document.getElementById("product-name").value = ""
    document.getElementById("product-price").value = ""
})
