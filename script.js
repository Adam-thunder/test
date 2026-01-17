const regForm = document.getElementById("registrationForm");
const payForm = document.getElementById("paymentForm");

regForm.addEventListener("submit", function(e) {
  e.preventDefault();
  regForm.classList.add("hidden");
  payForm.classList.remove("hidden");
});

function payUPI() {
  window.location.href =
    "upi://pay?pa=yourupi@bank&pn=SPORTIVA%202K26&am=500&cu=INR";
}

payForm.addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Submitted successfully!\nStatus: Pending Admin Verification");
});
