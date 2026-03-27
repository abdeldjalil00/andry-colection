function openOrder(name, price) {
    document.getElementById('orderModal').style.display = 'block';
    document.getElementById('selectedProduct').value = name;
    document.getElementById('selectedPrice').value = price;
}

function closeOrder() {
    document.getElementById('orderModal').style.display = 'none';
}

// إغلاق النافذة عند الضغط خارجها
window.onclick = function(event) {
    let modal = document.getElementById('orderModal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

document.getElementById('purchaseForm').onsubmit = function(e) {
    e.preventDefault();
    alert("شكراً لطلبك! سنتصل بك قريباً لتأكيد التوصيل.");
    closeOrder();
}