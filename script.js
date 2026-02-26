// Rent buttons
const buttons = document.querySelectorAll("button");
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Booking functionality coming soon!");
  });
});

// Contact form
const form = document.querySelector("form");
if(form){
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
    form.reset();
  });
}