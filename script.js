// Initialize EmailJS
(function() {
  emailjs.init("YOUR_PUBLIC_KEY"); // replace with your public key
})();

document.getElementById("feedbackForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let date = document.getElementById("date").value;
  let work = document.getElementById("work").value;
  let challenges = document.getElementById("challenges").value;
  let plan = document.getElementById("plan").value;

  // Save to Local Storage
  localStorage.setItem("eodData", JSON.stringify({
    name, date, work, challenges, plan
  }));

  // Send Email
  emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
    employee_name: name,
    date: date,
    work_done: work,
    challenges: challenges,
    next_plan: plan
  })
  .then(function(response) {
    document.getElementById("message").innerText = "✅ Report Sent Successfully!";
    document.getElementById("feedbackForm").reset();
  })
  .catch(function(error) {
    document.getElementById("message").innerText = "❌ Failed to send. Try again!";
    console.error(error);
  });
});

// Auto-fill previous data
window.onload = function() {
  let savedData = JSON.parse(localStorage.getItem("eodData"));
  if (savedData) {
    document.getElementById("name").value = savedData.name;
  }
};