
document.getElementById("registrationForm").addEventListener("submit", function(event) {
  let valid = true;

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value;
  let phone = document.getElementById("phone").value.trim()
  if (name.length < 3) {
    alert("Name must be at least 3 characters long.");
    valid = false;
  }
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("Please enter a valid email address.");
    valid = false;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters long.");
    valid = false;
  }

  let phonePattern = /^[0-9]{10}$/;
  if (!phone.match(phonePattern)) {
    alert("Phone number must be exactly 10 digits.");
    valid = false;
  }
  if (!valid) {
    event.preventDefault();
  }
});
