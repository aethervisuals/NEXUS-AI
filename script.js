
// NEXUS AI - MAIN SYSTEM

const input = document.querySelector(".chat input");
const sendButton = document.querySelector(".chat button");
const welcome = document.querySelector(".welcome");

const newChatButton = document.getElementById("new-chat");
const chatHistory = document.getElementById("chat-history");

const splash = document.getElementById("splash");
const progress = document.getElementById("splash-progress");

// CHAT AREA

const chatArea = document.createElement("div");
chatArea.className = "messages";
welcome.after(chatArea);

// MEMORY

let chats = [];

try {
    chats = JSON.parse(localStorage.getItem("nexus_chats")) || [];
    if (!Array.isArray(chats)) chats = [];
} catch (error) {
    chats = [];
}

let currentChat = null;

function saveChats() {
    localStorage.setItem("nexus_chats", JSON.stringify(chats));
}

// DISPLAY MESSAGE

function addMessage(text, sender) {
    const message = document.createElement("div");

    message.className = "message " + sender;
    message.textContent = text;

    chatArea.appendChild(message);
    chatArea.scrollTop = chatArea.scrollHeight;
}

// CREATE CHAT

function createNewChat() {
    const chat = {
        id: Date.now(),
        title: "Новый чат",
        messages: []
    };

    chats.push(chat);
    currentChat = chat;

    welcome.style.display = "none";
    chatArea.innerHTML = "";

    saveChats();
    updateChatHistory();
}

// CHAT HISTORY

function updateChatHistory() {
    chatHistory.innerHTML = "";

    chats.forEach(chat => {
        const row = document.createElement("div");
        row.className = "history-row";

        const openButton = document.createElement("button");
        openButton.className = "history-item";
        openButton.textContent = chat.title;

        openButton.addEventListener("click", () => {
            openChat(chat.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-chat";
        deleteButton.textContent = "×";

        deleteButton.addEventListener("click", () => {
            deleteChat(chat.id);
        });

        row.appendChild(openButton);
        row.appendChild(deleteButton);

        chatHistory.appendChild(row);
    });
}

// OPEN CHAT

function openChat(id) {
    currentChat = chats.find(chat => chat.id === id);

    if (!currentChat) return;

    welcome.style.display = "none";
    chatArea.innerHTML = "";

    currentChat.messages.forEach(message => {
        addMessage(message.text, message.sender);
    });
}

// DELETE CHAT

function deleteChat(id) {
    chats = chats.filter(chat => chat.id !== id);

    if (currentChat && currentChat.id === id) {
        currentChat = null;
        chatArea.innerHTML = "";
        welcome.style.display = "block";
    }

    saveChats();
    updateChatHistory();
}

// SEND MESSAGE

function sendMessage() {
    const text = input.value.trim();

    if (!text) return;

    if (!currentChat) {
        createNewChat();
    }

    const activeChat = currentChat;

    addMessage(text, "user");

    activeChat.messages.push({
        text: text,
        sender: "user"
    });

    if (activeChat.messages.length === 1) {
        activeChat.title = text.slice(0, 20);
    }

    input.value = "";

    saveChats();
    updateChatHistory();

    setTimeout(() => {
        const answer =
            "Я получил твоё сообщение. Логическое ядро NEXUS AI готовится к работе.";

        addMessage(answer, "ai");

        activeChat.messages.push({
            text: answer,
            sender: "ai"
        });

        saveChats();
    }, 500);
}

// BUTTONS

sendButton.addEventListener("click", sendMessage);

input.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        sendMessage();
    }
});

newChatButton.addEventListener("click", createNewChat);

// RESTORE HISTORY

updateChatHistory();

if (chats.length > 0) {
    openChat(chats[chats.length - 1].id);
}

// LOADING SCREEN

if (splash && progress) {
    let loading = 0;

    const timer = setInterval(() => {
        loading += 2;
        progress.style.width = loading + "%";

        if (loading >= 100) {
            clearInterval(timer);

            setTimeout(() => {
                splash.style.opacity = "0";

                setTimeout(() => {
                    splash.style.display = "none";
                }, 600);
            }, 400);
        }
    }, 50);
}
