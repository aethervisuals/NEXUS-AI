
const input = document.querySelector(".chat input");
const sendButton = document.querySelector(".chat button");
const welcome = document.querySelector(".welcome");

const chatArea = document.createElement("div");
chatArea.className = "messages";
welcome.after(chatArea);

function addMessage(text, sender) {
    const message = document.createElement("div");
    message.className = "message " + sender;
    message.textContent = text;

    chatArea.appendChild(message);
    chatArea.scrollTop = chatArea.scrollHeight;
}

function sendMessage() {
    const text = input.value.trim();

    if (!text) return;

    addMessage(text, "user");
    input.value = "";

    setTimeout(() => {
        addMessage(
            "Я получил твоё сообщение. Логическое ядро NEXUS AI готовится к работе.",
            "ai"
        );
    }, 700);
}

sendButton.addEventListener("click", sendMessage);

input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        sendMessage();
    }
});
