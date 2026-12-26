function get(id) { return document.getElementById(id); }

if (get("bmiForm")) {
  get("bmiForm").addEventListener("submit", function (e) {
    e.preventDefault();
    let w = get("weight").value;
    let h = get("height").value;
    let bmi = w / (h * h);
    let type;
    if (bmi < 18.5) type = "Underweight";
    else if (bmi < 25) type = "Normal";
    else if (bmi < 30) type = "Overweight";
    else type = "Obese";
    get("result").textContent = "Your BMI: " + bmi.toFixed(1) + " (" + type + ")";
  });
}

if (get("contactForm")) {
  get("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    get("msg").textContent = "Thank you " + get("name").value;
    this.reset();
  });
}

let buttons = document.getElementsByClassName("details");
for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    alert(this.getAttribute("data-info"));
  });
}

