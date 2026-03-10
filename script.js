"use strict";

//defining variables for cart and total
let cart = [];
let total = 0;
let subtotal = 0;
let tax = 1.07;
let shipping = 50.0;

//defining variables for selecting DOM elements
let productDiv = document.getElementById("shop");
let productButtons = [];
let cartElement = document.getElementById("cart-info");
let clearCartBtn = document.getElementById("clearBtn");
let checkoutCart = document.getElementById("checkoutBtn");
let formInfo = {
  name: "",
  phone: 0,
  email: "",
  comments: "",
};
let formSubmit = document.getElementById("submitForm");
let phoneReqSpan = document.getElementById("phoneReqSpan");
let emailReqSpan = document.getElementById("emailReqSpan");
let contactSection = document.getElementById("contact");
let modeToggle = document.getElementById("lightDarkMode");
let lightModeStatus = true;

//form elements
let formName = "";
let formPhone = 0;
let formEmail = "";
let formComments = "";

//validated booleans for form submission
let nameIsValid = false;
let phoneIsValid = false;
let commentsIsValid = false;
let emailIsValid = false;

//guitar products array
let products = [
  {
    id: 0,
    name: "Prussian Blue Electric Guitar",
    price: 1999.99,
    img: "assets/prussianblue.jpg",
  },
  {
    id: 1,
    name: "Hardshell Case",
    price: 199.99,
    img: "assets/hardshellcase.jpg",
  },
  {
    id: 2,
    name: "Black Acoustic-Electric Guitar",
    price: 329.99,
    img: "assets/acousticblack.jpg",
  },
  {
    id: 3,
    name: "Joe Satriani Gold Electric Guitar",
    price: 5999.99,
    img: "assets/satrianigold.jpg",
  },
  {
    id: 4,
    name: "Tube Screamer Overdrive Pedal",
    price: 99.99,
    img: "assets/tubescreamer.jpg",
  },
  {
    id: 5,
    name: "Tim Henson Metallic Mauve",
    price: 1499.99,
    img: "assets/timhensonpink.jpg",
  },
  {
    id: 6,
    name: "Midnight Electric Guitar",
    price: 499.99,
    img: "assets/blackelectric.jpg",
  },
  {
    id: 7,
    name: "Black Guitar Gig Bag",
    price: 59.99,
    img: "assets/gigbag.jpg",
  },
  {
    id: 8,
    name: "Electric Guitar - Flat Black",
    price: 249.99,
    img: "assets/flatblackelectric.jpg",
  },
];

//calculates cart total
function calculateTotal() {
  subtotal = 0;
  total = 0;
  //loops through cart array and adds each item price to subtotal
  for (let product of cart) {
    subtotal = subtotal + product.price;
  }
  //multiplies subtotal by tax rate and adds shipping
  total = subtotal * tax + shipping;

  //formatting amounts for output
  subtotal = subtotal.toFixed(2);
  total = total.toFixed(2);
}
//function to add an item to the cart
function cartClick(e) {
  //here for each HTML element, I matched the dataset-id attribute to the position in the array, so on button click it can be easily added to the cart
  let selectedProduct = e.target.dataset.id;
  cart.push(products[selectedProduct]);
  // calls the render cart function each time an item is added to update the DOM
  renderCart();
}

//assigns functions to card buttons
function assignFunctions() {
  // loops through product buttons to add the cartClick function to each one
  if (productButtons.length > 0) {
    for (let i = 0; i < productButtons.length; i++) {
      productButtons[i].addEventListener("click", cartClick);
    }
  }
}
//adds product cards to the page
function populateCards() {
  // adding product cards to page for each product in the array of data
  let output = ``;
  products.forEach((product) => {
    output += `<div class="card">
        <img
          alt="image of ${product.name}"
          src="${product.img}"
        />
        <div class="product-info">
          <div>
            <h3>${product.name}</h3>
            <hr>
            <p>$${product.price}</p>
          </div>
          <button class="cart-btn" data-id="${product.id}">Add to Cart</button>
        </div>
      </div>`;
  });
  productDiv.innerHTML = output;
  productButtons = document.getElementsByClassName("cart-btn");
  // added the assign functions to this area because the cards needed to exist in the DOM before I could add the functions to them
  assignFunctions();
}

//renders cart content to the screen based on the contents of the cart array
function renderCart() {
  // clear cartOutput first, calculate the totals to get updated amounts, then loop through the products to display them each in a <ul> to the page
  let cartOutput = "";
  calculateTotal();
  if (cart.length > 0) {
    let cartList = "";
    for (let product of cart) {
      cartList += `<li>${product.name}: $${product.price}</li>`;
    }
    cartOutput = `<ul>${cartList}<hr><li>Subtotal: $${subtotal}</li><li>Shipping: $${shipping}</li></ul>
    <hr><li>Total: $${total}</li>`;
  }

  cartElement.innerHTML = cartOutput;
}
//clears cart and resets output
function clearCart() {
  cart = [];
  renderCart();
}
//no real functionality since this is not a real store
function checkout() {
  // check to see if the cart is empty to prompt the user to add items, then end the function with return
  if (!(cart.length > 0)) {
    cartElement.innerHTML = `<h3>Add some items to your cart to get rockin'!</h3>`;
    return;
  }

  // if the cart has products, loop through the products, call calculateTotal, and then display the success message to the user
  let productsString = "";
  for (let product of cart) {
    productsString += `<li>${product.name}</li>`;
  }
  calculateTotal();
  cartElement.innerHTML = `<h3>Success!</h3>
  <p>Get Excited, here's what you're getting:</p>
  <ul>
    ${productsString}
  </ul>
  <hr>
  <p>Total: ${total} - Payment Approved</p>
  `;
  cart = [];
}

//validate form functions will call separately to validate each element
function validateName() {
  //Regex to test for full name, requires two groups of alphabetical characters with one space in between
  let nameTest = /^[A-Za-z]+ [A-Za-z]+$/;
  formName = document.getElementById("inputName").value;
  // if name passes test, hide the error message, assign the name to the form object, and flip the boolean to true
  if (nameTest.test(formName)) {
    document.getElementById("nameError").hidden = true;
    formInfo.name = formName;
    nameIsValid = true;
  }
  // if name does not pass test, show the error message, clear the form info name, and flip the boolean to false
  if (!nameTest.test(formName)) {
    document.getElementById("nameError").hidden = false;
    nameIsValid = false;
  }
}
//validates phone number and updates DOM error messages
function validatePhone() {
  //clear the email error if user switches preferred contact to phone
  document.getElementById("emailError").hidden = true;
  formPhone = document.getElementById("inputPhone").value;
  formEmail = document.getElementById("inputEmail").value;
  // test for 10 digit number
  let phoneTest = /^\d{10}$/;
  // changing the required marker based on user preference selection
  phoneReqSpan.hidden = false;
  emailReqSpan.hidden = true;

  // handle the DOM if phone passes
  if (phoneTest.test(formPhone)) {
    phoneIsValid = true;
    formInfo.phone = formPhone;
    formInfo.email = formEmail;
    document.getElementById("phoneError").hidden = true;
  }

  // handle the DOM if phone fails
  if (!phoneTest.test(formPhone)) {
    phoneIsValid = false;
    formInfo.phone = 0;
    document.getElementById("phoneError").hidden = false;
  }
}
//validates email and updates DOM error messages
function validateEmail() {
  // clear the phone error if user switches preferred contact to email
  document.getElementById("phoneError").hidden = true;
  formEmail = document.getElementById("inputEmail").value;
  formPhone = document.getElementById("inputPhone").value;
  // regex for valid email address
  let emailTest = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  phoneReqSpan.hidden = true;
  emailReqSpan.hidden = false;

  if (emailTest.test(formEmail)) {
    emailIsValid = true;
    formInfo.email = formEmail;
    formInfo.phone = formPhone;
    document.getElementById("emailError").hidden = true;
  }

  if (!emailTest.test(formEmail)) {
    emailIsValid = false;
    formInfo.email = "";
    document.getElementById("emailError").hidden = false;
  }
}
//validates that any comments are entered
function validateComments() {
  formComments = document.getElementById("comments").value;
  if (formComments.length > 0) {
    commentsIsValid = true;
    document.getElementById("commentError").hidden = true;
    formInfo.comments = formComments;
  }

  if (formComments.length === 0) {
    commentsIsValid = false;
    document.getElementById("commentError").hidden = false;
    formInfo.comments = "";
  }
}
//updates DOM with success message on submitting form
function formSuccess() {
  let successOutputString = `
  <div class="successMessage">
  <h3>Thank you, ${formInfo.name} for contacting us!</h3>
  <p>We will get back to you shortly!</p>
  <br>
  <p>Name: ${formInfo.name}</p>
  <br>
  <p>Email: ${formInfo.email}</p>
  <br>
  <p>Phone: ${formInfo.phone}</p>
  <br>
  <p>Comments: ${formInfo.comments}</p>
  </div>
  `;

  contactSection.innerHTML = successOutputString;
}

//calls all validator functions separately and submits form on condition that all input is valid
function validateForm(e) {
  e.preventDefault();
  validateName();
  validateComments();
  // query selector used to get radio button value based off name attribute
  let selection = document.querySelector(
    'input[name="prefContact"]:checked'
  ).value;
  // if phone is selected, we need to validate phone
  if (selection === "phone") {
    validatePhone();
  }

  // if email is selected we need to validate email
  if (selection === "email") {
    validateEmail();
  }

  // only allows form to submit if Name is valid, either Phone or Email is valid, AND Comments are valid
  formInfo.comments = document.getElementById("comments").value;
  if (nameIsValid && (phoneIsValid || emailIsValid) && commentsIsValid) {
    formSuccess();
  }
}

//function to toggle between light and dark mode
function toggleMode() {
  // use the ! operator to switch between true/false values for light / dark mode
  // then add the darkMode class to some elements
  lightModeStatus = !lightModeStatus;
  if (lightModeStatus === true) {
    document.body.classList.remove("darkMode");
    document.getElementById("cart").classList.remove("darkMode");
  }

  if (lightModeStatus === false) {
    document.body.classList.add("darkMode");
    document.getElementById("cart").classList.add("darkMode");
  }
}

//add function to the clear and checkout buttons
clearCartBtn.addEventListener("click", clearCart);
checkoutCart.addEventListener("click", checkout);
formSubmit.addEventListener("click", validateForm);
modeToggle.addEventListener("click", toggleMode);

populateCards();
renderCart();
