const chatMessages = document.getElementById("chat-messages");
const chatInput = document.getElementById("chat-input");
const sendBtn = document.getElementById("send-btn");

// Enviar mensaje
sendBtn.addEventListener("click", sendMessage);
chatInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
});

// Función principal
async function sendMessage() {
    const text = chatInput.value.trim();
    if (text === "") return;

    addMessage(text, "user");
    chatInput.value = "";

    const response = await askAI(text);
    addMessage(response, "bot");
}

// Añadir mensajes al chat
function addMessage(text, sender) {
    const div = document.createElement("div");
    div.classList.add("msg", sender);
    div.textContent = text;
    chatMessages.appendChild(div);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Llamada al backend SEGURO
async function askAI(userText) {
    try {
        const res = await fetch("/api/chat.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: userText })
        });

        const data = await res.json();
        return data.response;

    } catch (error) {
        console.error(error);
        return "❌ Error conectando con el servidor.";
    }
}
