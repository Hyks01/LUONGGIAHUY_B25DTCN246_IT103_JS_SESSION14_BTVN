/*
DOM (Document Object Model)
   AI TẠO RA DOM? ==> khi trang web được tải lên thì trình duyệt sẽ tạo ra mô hình cây dom
   Dựa vào mô hình DOM này chúng ta có thể làm?
      + thay đổi nội dung trang web
      + thay đổi các phần tử, thuộc tính, ... của các thẻ HTML
      + tương tác các sự kiện trong phần tử HTML
   CÁC THÀNH PHẦN TRONG DOM
   1. ELEMENT (đối tượng )
      Các cách để lấy element.
      1. lấy theo id : document.getElementById(); =>> trả về duy nhất 1 đối tượng
      2. lấy theo class: document.getElementsByClassName
   2. ATRIBUTE (THUỘC TÍNH)
   3. TEXT : Nội dung

*/

function changeColor() {
  document.getElementById("heading").style.color = "red";
}
let h1_element = {
  style: {
    color: "red",
    backgroundColor: "green",
  },
};
