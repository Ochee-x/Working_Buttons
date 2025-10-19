function show(id) {
  let cards = document.querySelectorAll('.card');
  cards.forEach(c => c.style.display = 'none');
  document.getElementById(id).style.display = 'block';
}

// Greeter
function greet() {
  let name = document.getElementById("nameInput").value;
  document.getElementById("greetMsg").textContent =
    name ? "Hello, " + name + "!" : "Please enter your name.";
}



// BMI
function bmi() {
  let w = parseFloat(document.getElementById("w").value);
  let h = parseFloat(document.getElementById("h").value) / 100;
  if (!w || !h) {
    document.getElementById("bmiResult").textContent = "Please enter valid numbers.";
    return;
  }
  let result = (w / (h * h)).toFixed(2);
  document.getElementById("bmiResult").textContent = "Your BMI is " + result;
}


