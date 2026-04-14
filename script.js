let product =[
    {
        id:1,
        name:"iphone 15",
        price:50000,
        image:"https://www.imagineonline.store/products/iphone-15-mtp43hn-a?srsltid=AfmBOooWqNv9n-Wbx-1q2bdGaym93HzKB39AfpzPadDvX0D3w2Vx52KN"
    },
     {
        id:2,
        name:"iphone 16",
        price:60000,
        image:"https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSG5WoEYgNOCyALcxj7Mh7j34DgtHxaplEmggO5QegCvOC83vidoEMYPYnlWLN-rgBnu4AdJCBmkRNM2nL5k47sCiOAEHlLP1_4CLPWU25PyiKYFqgSB0xcpZ8"
    },
     {
        id:3,
        name:"iphone 17",
        price:70000,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhO8W5C8amx_HD98BxRakBF9b2n8vv68lXEQ&s"
    },
]
let cart = [];
function displayProducts(){
    let container = document.getElementById("productList");
    container.innerHTML = "";

    product.forEach(product =>{
        let itemInCart = cart.find(item => item.id === product.id);
        let qty = itemInCart ? itemInCart.quantity : 0;
        container.innerHTML +=`
    <div class="card">
    <img src="${product.image}" alt="${product.name}">
    <h3>${product.name}</h3>
    <p>Price: ${product.price} </p>
    <p>Quantity: ${qty}</p>
    <button onclick="increaseQty(${product.id})">+</button>
    <button onclick="decreaseQty(${product.id})">-</button>
    </div>
    `;
});
}

displayProducts();

function addToCart(id){
    let product = product.find(p =>p.id ===id);
    let itemInCart = cart.find(item => item.id === id);
    if(itemInCart){
        itemInCart.quantity +=1;
    }else{
        cart.push({
            ...product,
            quantity:1
        });
    }

   
}
 function renderCart(){
    let container = document.getElementById("cartItems");
    container.innerHTML = "";
    cart.forEach(item =>{
    container.innerHTML +=`
    <div class="cart-item">
    <h4>${item.name}</h4>
    <p>Price: ${item.price}</p>
    <p>Quantity: ${item.quantity}</p>

    <button onclick="increaseQty(${item.id})">+</button>
    <button onclick="decreaseQty(${item.id})">-</button>
    <button onclick="removeItem(${item.id})">Remove</button>
    </div>

    `;
 });
 updateTotal();
}
renderCart();


function removeItem(id){
    cart = cart.filter(i => i.id !== id);
    renderCart();
}

function updateTotal(){
let total = cart.reduce((sum, item) =>{
    return sum + item.price * item.quantity;
}, 0);
document.getElementById("totalAmount").innerText=total;
}

function increaseQty(id){
    let item = cart.find(i =>i.id === id);
    if(item){
        item.quantity++;
    }else{
        let prod = product.find(p => p.id === id);
        cart.push({...prod, quantity:1});
    }
    displayProducts();
    renderCart();
}

function decreaseQty(id){
    let item = cart.find(i => i.id === id);
    if(item){
        if(item.quantity > 1){
            item.quantity--;
        }else{
            cart = cart.filter(i => i.id !== id);
        }
    }
    displayProducts();
    renderCart();
}