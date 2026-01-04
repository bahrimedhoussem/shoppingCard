// SELECTEURS
let plusBtns = document.querySelectorAll(".fa-plus-circle");
let minusBtns = document.querySelectorAll(".fa-minus-circle");
let removeBtns = document.querySelectorAll(".fa-trash-alt");
let totalPriceSpan = document.querySelector(".total");
let heartBtns = document.querySelectorAll(".fa-heart");


plusBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    let card = btn.closest(".card-body");

    let quantityEl = card.querySelector(".quantity");
    let quantity = parseInt(quantityEl.textContent);
    quantity++;

    quantityEl.textContent = quantity;

    let unitPriceEl = card.querySelector(".unit-price");
    let unitPrice = parseInt(unitPriceEl.textContent);

    let total = parseInt(totalPriceSpan.textContent);
    total += unitPrice;

    totalPriceSpan.textContent = total + " $";
  });
});


minusBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    let card = btn.closest(".card-body");

    let quantityEl = card.querySelector(".quantity");
    let quantity = parseInt(quantityEl.textContent);

    if (quantity > 0) {
      quantity--;
      quantityEl.textContent = quantity;

      let unitPriceEl = card.querySelector(".unit-price");
      let unitPrice = parseInt(unitPriceEl.textContent);

      let total = parseInt(totalPriceSpan.textContent);
      total -= unitPrice;

      if (total < 0) total = 0;
      totalPriceSpan.textContent = total + " $";
    }
  });
});


removeBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    let card = btn.closest(".card-body");

    let quantityEl = card.querySelector(".quantity");
    let quantity = parseInt(quantityEl.textContent);

    let unitPriceEl = card.querySelector(".unit-price");
    let unitPrice = parseInt(unitPriceEl.textContent);

    let total = parseInt(totalPriceSpan.textContent);
    total -= quantity * unitPrice;

    if (total < 0) total = 0;
    totalPriceSpan.textContent = total + " $";

    card.remove();
  });


  
});

heartBtns.forEach(function (heart) {
  heart.addEventListener("click", function () {
    heart.classList.toggle("text-danger");
  });
});

