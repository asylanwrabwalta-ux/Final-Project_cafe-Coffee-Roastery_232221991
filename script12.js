document.getElementById("form")?.addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let people = document.getElementById("people").value;

  if (name.length < 3) {
    alert("Name must be at least 3 characters");
    return;
  }

  if (people <= 0) {
    alert("Invalid number of people");
    return;
  }

  document.getElementById("msg").innerText =
    "Reservation successful for " + name + " 🎉";
});
