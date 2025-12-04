document.addEventListener("DOMContentLoaded",()=>{


    let cartItems = [];
    const cartCount = document.getElementById("cart-count");
    const cartbox =document.getElementById("cart-item-list");
    const itemList = document.getElementById("item-list")
    const BuyButons = document.querySelectorAll(".buy-buton");
    const overlay = document.getElementById("overlay");
    
    

    BuyButons.forEach(button => {
       button.addEventListener("click",()=>{
        const ProductName = button.getAttribute("data-product");
        cartItems.push(ProductName);
        cartCount.textContent =cartItems.length;
        renderCart();
       });
        
    });

    document.getElementById("buton-icon-head").addEventListener("click",()=>{
        cartbox.classList.toggle("hidden");
        overlay.classList.toggle("hidden");
    });

    overlay.addEventListener("click",()=>{
        cartbox.classList.toggle("hidden");
        overlay.classList.toggle("hidden");
    });

    function renderCart(){
        itemList.innerHTML = "";
        cartItems.forEach(item =>{
            const li = document.createElement("li");
            li.textContent = item;
            itemList.appendChild(li);
        });
    }



});