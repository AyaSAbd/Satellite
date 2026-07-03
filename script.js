const questionButtons = document.querySelectorAll(".question-button");
const chatMessages = document.getElementById("chatMessages");

questionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const question = button.textContent.trim();
    const answer = button.getAttribute("data-answer");

    addMessage(question, "user-message");

    setTimeout(() => {
      addMessage(answer, "bot-message");
    }, 500);
  });
});

function addMessage(text, className) {
  const message = document.createElement("div");
  message.className = className;
  message.textContent = text;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}