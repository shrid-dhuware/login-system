// Tumhara Base API URL
const BASE_URL = "https://test.totalchaos.online";

// DOM Elements selection
const chatBox = document.getElementById('chatBox');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const refreshBtn = document.getElementById('refreshBtn');
const latestBtn = document.getElementById('latestBtn');

// 1. Saare Messages Fetch karne ka function
async function fetchAllMessages() {
    try {
        const response = await fetch(`${BASE_URL}/read/all`);
        const data = await response.json();
        
        chatBox.innerHTML = ''; // Box ko empty karo
        
        if (data.length === 0) {
            chatBox.innerHTML = '<p style="color: #9ca3af; text-align: center;">No messages yet.</p>';
            return;
        }

        data.forEach(msg => {
            const msgDiv = document.createElement('div');
            msgDiv.className = 'msg-item';
            msgDiv.textContent = msg;
            chatBox.appendChild(msgDiv);
        });

        // Auto scroll to bottom
        chatBox.scrollTop = chatBox.scrollHeight;
    } catch (error) {
        console.error("Error fetching messages:", error);
        chatBox.innerHTML = '<p style="color: red;">Failed to load messages.</p>';
    }
}

// 2. Sirf Latest Message Fetch karne ka function
async function fetchLatestMessage() {
    try {
        const response = await fetch(`${BASE_URL}/read`);
        const data = await response.json();
        
        if (data.message === null) {
            alert("No messages available.");
        } else {
            alert(`Latest Message: ${data.message}`);
        }
    } catch (error) {
        console.error("Error fetching latest:", error);
    }
}

// 3. New Message Send karne ka function
async function sendMessage() {
    const text = messageInput.value.trim();
    if (!text) return; // Khali message send nahi hoga

    try {
        const response = await fetch(`${BASE_URL}/send`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ text: text })
        });

        if (response.ok) {
            messageInput.value = ''; // Input clear karo
            fetchAllMessages(); // Naya message dikhane ke liye reload karo
        } else {
            alert("Failed to send message.");
        }
    } catch (error) {
        console.error("Error sending message:", error);
    }
}

// --- Event Listeners ---

// Click events
sendBtn.addEventListener('click', sendMessage);
refreshBtn.addEventListener('click', fetchAllMessages);
latestBtn.addEventListener('click', fetchLatestMessage);

// Enter key press event input box par
messageInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        sendMessage();
    }
});

// Page load hote hi messages automatic load ho jayein
window.addEventListener('DOMContentLoaded', fetchAllMessages);