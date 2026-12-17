let cart = [];
function addToCart(name, price) {
    let found = false;
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name === name) {
            cart[i].quantity++;
            found = true;
        }
    }
    if (found === false) {
        let item = {
            name: name,
            price: price,
            quantity: 1
        };
        cart.push(item);
    }
    alert("Food added Successfully");
    displayCart();
}
let buttons = document.querySelectorAll(".food-card button");
for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function() {
        alert("Add to carrt button clicked!");
        let name = buttons[i].getAttribute("data-name");
        let price = Number(buttons[i].getAttribute("data-price"));
        alert(name + " -rs" +price);
        addToCart(name, price);
    });
}
function displayCart() {
    let cartContainer = document.getElementById("cart-container");
    cartContainer.innerHTML = "";
    let subtotal = 0;
    let count = 0;
    if (cart.length === 0) {
        cartContainer.innerHTML = "Your cart is empty!";
    }
    for (let i = 0; i < cart.length; i++) {
        let amount = cart[i].price * cart[i].quantity;
        subtotal = subtotal + amount;
        count = count + cart[i].quantity;
        cartContainer.innerHTML += `
            <div>
                <h3>${cart[i].name}</h3>
                <p>Price: ₹${cart[i].price}</p>
                <p>Quantity: ${cart[i].quantity}</p>
                <p>Amount: ₹${amount}</p>
                <button onclick="increaseQuantity(${i})">+</button>
                <button onclick="decreaseQuantity(${i})">-</button>
                <button onclick="removeItem(${i})">Remove</button>
            </div>
        `;
    }
    let tax = subtotal * 0.05;
    let total = subtotal + tax;
    document.getElementById("cart-count").textContent = count;
    document.getElementById("subtotal").textContent = subtotal.toFixed(2);
    document.getElementById("tax").textContent = tax.toFixed(2);
    document.getElementById("total").textContent = total.toFixed(2);
    localStorage.setItem("oorSuvaiCart", JSON.stringify(cart));
}
function increaseQuantity(index) {
    cart[index].quantity++;
    displayCart();
}
function decreaseQuantity(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    }
    displayCart();
}
function removeItem(index) {
    cart.splice(index, 1);
    displayCart();
}
document.getElementById("checkout-btn").addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Please add items to your cart!");
    } else {
        document.getElementById("checkout").hidden = false;
        document.getElementById("checkout").scrollIntoView({behavior: "smooth"});
    }
});
document.getElementById("checkout-form").addEventListener("submit", function(event) {
    event.preventDefault();
    let name = document.getElementById("customer-name").value;
    let phone = document.getElementById("customer-phone").value;
    let address = document.getElementById("customer-address").value;
    let payment = document.getElementById("payment").value;
    let valid = true;
    if (name === "") {
        document.getElementById("name-error").textContent = "Enter your name";
        valid = false;
    } else {
        document.getElementById("name-error").textContent = "";
    }
    if (!/^[6-9][0-9]{9}$/.test(phone)) {
        document.getElementById("phone-error").textContent = "Enter valid 10 digit phone number";
        valid = false;
    } else {
        document.getElementById("phone-error").textContent = "";
    }
    if (address === "") {
        document.getElementById("address-error").textContent = "Enter your address";
        valid = false;
    } else {
        document.getElementById("address-error").textContent = "";
    }
    if (payment === "") {
        document.getElementById("payment-error").textContent = "Select payment method";
        valid = false;
    } else {
        document.getElementById("payment-error").textContent = "";
    }
    if (valid === true) {
        let orderNumber = Math.floor(Math.random() * 100000);
        document.getElementById("order-details").innerHTML =
            "<h3>Order Number: " + orderNumber + "</h3>" +
            "<p>Thank you, " + name + "!</p>" +
            "<p>Your order has been placed successfully</p>" +
            "<p>Payment Method: " + payment + "</p>" +
            "<p>Total Amount: ₹" + document.getElementById("total").textContent + "</p>";
        cart = [];
        displayCart();
        document.getElementById("checkout").hidden = true;
        document.getElementById("confirmation").hidden = false;
        document.getElementById("checkout-form").reset();
    }
});
displayCart();