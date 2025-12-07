// ADD BUTTON
const add_btn = document.querySelector(".btn-add");

add_btn.addEventListener("click", () => {
  window.location.href = "product-add.html";
});

// DELETE BUTTON
const deleteBtns = document.querySelectorAll(".delete-btn");

deleteBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();

    const card = btn.closest(".card");

    card.remove();
  });
});

// EDIT BUTTON
const editBtns = document.querySelectorAll(".edit-btn");

editBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    window.location.href = "product-update.html";
  });
});

// Ngga sempat membuat fungsi edit & update
