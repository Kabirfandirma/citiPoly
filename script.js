// Index Front End
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const role = document.getElementById("role").value;
  const matric = document.getElementById("matric").value.trim();

  if (!role || !matric) {
    alert("Please fill all fields before logging in.");
    return;
  }

  alert(`Login successful as ${role.toUpperCase()}!`);
  // Later we'll redirect each role to their dashboard
});
