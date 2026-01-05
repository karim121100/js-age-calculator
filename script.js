function calculateAge() {
  const dob = new Date(document.getElementById("dob").value);
  const today = new Date();

  if (!dob.getTime()) {
    document.getElementById("result").textContent = "Please select date";
    return;
  }

  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();

  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
    age--;
  }

  document.getElementById("result").textContent = "Your age: " + age + " years";
}
