const form = document.getElementById("feedbackForm");
const feedbackList = document.getElementById("feedbackList");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  
  const feedback = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value,
  };

  const res = await fetch("http://localhost:5001/feedback", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(feedback)
  });

  const data = await res.json();
  alert(data.message);
  form.reset();
  loadFeedbacks();
});

async function loadFeedbacks() {
  const res = await fetch("http://localhost:5001/feedbacks");
  const feedbacks = await res.json();

  feedbackList.innerHTML = "";
  feedbacks.forEach(f => {
    const div = document.createElement("div");
    div.className = "feedback-item";
    div.innerHTML = `<strong>${f.name}</strong> (${f.email})<br>${f.message}`;
    feedbackList.appendChild(div);
  });
}

loadFeedbacks();
