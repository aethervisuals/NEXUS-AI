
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

    if (!currentChat) {
        createNewChat();
    }

    addMessage(text, "user");

    currentChat.messages.push({
        text: text,
        sender: "user"
    });

    if (currentChat.messages.length === 1) {
        currentChat.title = text.slice(0, 20);
        updateChatHistory();
    }

    input.value = "";

    setTimeout(() => {
        const answer =
            "Я получил твоё сообщение. Логическое ядро NEXUS AI готовится к работе.";

        addMessage(answer, "ai");

        currentChat.messages.push({
            text: answer,
            sender: "ai"
        });localStorage.setItem("nexus_chats", JSON.stringify(chats));
    }, 700);
}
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
// NEXUS AI SYSTEM STARTUP

const splash = document.getElementById("splash");
const progress = document.getElementById("splash-progress");

let loading = 0;

const loadingTimer = setInterval(() => {
    loading += 2;

    progress.style.width = loading + "%";

    if (loading >= 100) {
        clearInterval(loadingTimer);

        setTimeout(() => {
            splash.style.opacity = "0";

            setTimeout(() => {
                splash.style.display = "none";
            }, 600);

        }, 400);
    }
}, 50);
// NEXUS AI CHAT MANAGER

const newChatButton = document.getElementById("new-chat");
const chatHistory = document.getElementById("chat-history");

let chats = JSON.parse(localStorage.getItem("nexus_chats")) || [];
let currentChat = null;

function createNewChat() {
    const chat = {
        id: Date.now(),
        title: "Новый чат",
        messages: []
    };

    chats.push(chat);
    currentChat = chat;localStorage.setItem("nexus_chats", JSON.stringify(chats));

    chatArea.innerHTML = "";
    welcome.style.display = "none";

    function updateChatHistory() {
    chatHistory.innerHTML = "";

    chats.forEach(chat => {
        const item = document.createElement("div");
        item.className = "history-row";

        const openButton = document.createElement("button");
        openButton.textContent = chat.title;
        openButton.className = "history-item";

        openButton.addEventListener("click", () => {
            openChat(chat.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "×";
        deleteButton.className = "delete-chat";

        deleteButton.addEventListener("click", () => {
            deleteChat(chat.id);
        });

        item.appendChild(openButton);
        item.appendChild(deleteButton);

        chatHistory.appendChild(item);
    });

    localStorage.setItem("nexus_chats", JSON.stringify(chats));
}

function deleteChat(id) {
    chats = chats.filter(chat => chat.id !== id);

    if (currentChat && currentChat.id === id) {
        currentChat = null;
        chatArea.innerHTML = "";
        welcome.style.display = "block";
    }

    updateChatHistory();
}
}localStorage.setItem("nexus_chats", JSON.stringify(chats));

function updateChatHistory() {
    chatHistory.innerHTML = "";

    chats.forEach(chat => {
        const item = document.createElement("button");

        item.textContent = chat.title;
        item.className = "history-item";

        item.addEventListener("click", () => {
            openChat(chat.id);
        });

        chatHistory.appendChild(item);
    });
}

function openChat(id) {
    currentChat = chats.find(chat => chat.id === id);

    chatArea.innerHTML = "";

    currentChat.messages.forEach(message => {
        addMessage(message.text, message.sender);
    });

    welcome.style.display = "none";
}

newChatButton.addEventListener("click", createNewChat);
// RESTORE SAVED CHATS

function restoreChats() {
    updateChatHistory();

    if (chats.length > 0) {
        currentChat = chats[chats.length - 1];

        openChat(currentChat.id);

        console.log("NEXUS AI: История восстановлена.");
    } else {
        console.log("NEXUS AI: История пока пуста.");
    }
}

restoreChats();
    updateChatHistory();

    if (chats.length > 0) {
        console.log("NEXUS AI: История чатов загружена.");
    } else {
        console.log("NEXUS AI: История пока пуста.");
    }
}

restoreChats();
.history-row {
    display: flex;
    gap: 5px;
    align-items: center;
}

.history-row .history-item {
    flex: 1;
    min-width: 0;
}

.delete-chat {
    width: 32px;
    height: 38px;
    background: #251722;
    color: #FF6577;
    border: 1px solid #63313D;
    border-radius: 7px;
    cursor: pointer;
}

.delete-chat:hover {
    background: #48202C;
    border-color: #FF6577;
}
