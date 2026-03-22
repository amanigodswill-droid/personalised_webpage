// Select form
const form = document.getElementById("userForm");

// Handle form submission
form.addEventListener("submit", function(event) {
  event.preventDefault();

  // Get values
  const name = document.getElementById("name").value.trim();
  const age = document.getElementById("age").value;

  // Validation
  if (name === "" || age <= 0) {
    alert("Please enter valid details!");
    return;
  }

  // Save to localStorage
  localStorage.setItem("name", name);
  localStorage.setItem("age", age);

  // Display data
  displayData();
});

// Function to display everything
function displayData() {
  const name = localStorage.getItem("name");
  const age = localStorage.getItem("age");

  // Greeting
  document.getElementById("greeting").innerText = `Hello, ${name}! 👋 Welcome back.`;

  // Age in months
  const months = calculateMonths(age);
  document.getElementById("ageMonths").innerText = `You are ${months} months old.`;

  // Adult check
  if (age >= 18) {
    document.getElementById("adultCheck").innerText = "✅ You can access adult content.";
  } else {
    document.getElementById("adultCheck").innerText = "❌ You are too young for adult content.";
  }

  // Quotes loop
  const quotes = [
    "Keep pushing forward 💪",
    "Believe in yourself 🌟",
    "Success is coming 🚀",
    "Stay focused 🔥",
    "Never give up 🙌"
  ];

  const quoteDiv = document.getElementById("quotes");
  quoteDiv.innerHTML = "";

  for (let i = 0; i < quotes.length; i++) {
    quoteDiv.innerHTML += `<p>${quotes[i]}</p>`;
  }
}

// Function to calculate months
function calculateMonths(age) {
  return age * 12;
}

// Load saved data on refresh
window.onload = function() {
  if (localStorage.getItem("name")) {
    displayData();
  }
};