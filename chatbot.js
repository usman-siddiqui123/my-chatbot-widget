// Function jo Chatbot ko initialize (shuru) karegi aur DOM mein add karegi.
function initializeChatbotWidget() {

    // 🚩 Qadam 2: Yahan Apna Asli API Link Daalein!
    // Agar sirf testing karni hai toh isse mat badlein.
    const API_ENDPOINT = "https://your-chatbot-api.com/api/chat"; 

    // --- 1. Zaroori Styling (CSS) Add Karna ---
    const style = document.createElement('style');
    style.innerHTML = `
        /* --- Chatbot Window --- */
        #chatbot-window {
            position: fixed;
            bottom: 100px;
            right: 30px;
            width: 320px;
            height: 400px;
            background-color: #fff;
            border-radius: 8px;
            box-shadow: 0 5px 40px rgba(0,0,0,0.3);
            display: none;
            flex-direction: column;
            z-index: 9999;
            overflow: hidden;
            font-family: Arial, sans-serif;
            transition: all 0.3s ease-in-out;
        }
        
        /* --- Chat Button --- */
        #chatbot-button {
            position: fixed;
            bottom: 30px;
            right: 30px;
            background-color: #5cb85c; /* Green Button */
            color: white;
            padding: 15px;
            border-radius: 50%;
            border: none;
            cursor: pointer;
            font-size: 24px;
            z-index: 10000;
            box-shadow: 0 2px 10px rgba(0,0,0,0.2);
            line-height: 1; /* Icon ko center karne ke liye */
        }
        
        /* --- Chat Messages Area --- */
        #chat-messages {
            flex-grow: 1;
            padding: 15px;
            overflow-y: auto;
            background-color: #f7f7f7;
            display: flex;
            flex-direction: column;
        }
        
        /* --- Message Bubbles --- */
        .user-message, .bot-message {
            max-width: 80%;
            padding: 10px;
            border-radius: 18px;
            margin-bottom: 8px;
            line-height: 1.4;
        }
        .user-message {
            background-color: #dcf8c6;
            align-self: flex-end;
            margin-left: auto;
        }
        .bot-message {
            background-color: #e5e5ea;
            align-self: flex-start;
            margin-right: auto;
        }

        /* --- Input Area --- */
        #chatbot-input-area {
            display: flex;
            padding: 10px;
            border-top: 1px solid #ddd;
        }
        #chat-input {
            flex-grow: 1;
            padding: 10px;
            border: 1px solid #ccc;
            border-radius: 20px;
            margin-right: 8px;
            outline: none;
        }
        #send-btn {
            background-color: #007bff;
            color: white;
            border: none;
            border-radius: 20px;
            padding: 10px 15px;
            cursor: pointer;
            transition: background-color 0.2s;
        }
        #send-btn:hover {
            background-color: #0056b3;
        }
    `;
    document.head.appendChild(style);

    // --- 2. HTML Elements Banana aur DOM mein Add Karna ---
    const chatButton = document.createElement('button');
    chatButton.id = 'chatbot-button';
    chatButton.innerText = '💬'; 

    const chatWindow = document.createElement('div');
    chatWindow.id = 'chatbot-window';
    chatWindow.innerHTML = `
        <div style="padding:10px; background-color:#337ab7; color:white; text-align:center; border-radius: 8px 8px 0 0;">Chat Support</div>
        <div id="chat-messages"></div>
        <div id="chatbot-input-area">
            <input type="text" id="chat-input" placeholder="Type a message...">
            <button id="send-btn">Send</button>
        </div>
    `;

    document.body.appendChild(chatButton);
    document.body.appendChild(chatWindow);

    // --- 3. Logic aur Event Handling ---
    const chatInput = document.getElementById('chat-input');
    const sendButton = document.getElementById('send-btn');
    const chatMessages = document.getElementById('chat-messages');

    // Chat Window show/hide karna
    chatButton.addEventListener('click', () => {
        const isHidden = chatWindow.style.display === 'none';
        chatWindow.style.display = isHidden ? 'flex' : 'none';
        if (isHidden) chatInput.focus();
    });

    // Message Bhejne ka function
    const sendMessage = () => {
        const userMessage = chatInput.value.trim();
        if (userMessage === '') return;

        displayMessage(userMessage, 'user');
        chatInput.value = '';
        getChatbotResponse(userMessage);
    };

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
    sendButton.addEventListener('click', sendMessage);

    // --- 4. Message Display Aur Response Logic Functions ---

    function displayMessage(message, sender) {
        const messageElement = document.createElement('p');
        messageElement.classList.add(sender + '-message');
        messageElement.innerText = message;
        chatMessages.appendChild(messageElement);
        // Scroll bottom tak
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function getChatbotResponse(userText) {
        displayMessage("Typing...", 'bot');

        // --- DUMMY RESPONSE FOR TESTING (API Link Check) ---
        if (API_ENDPOINT.includes('your-chatbot-api.com')) {
            setTimeout(() => {
                // 'Typing...' message ko remove karna
                if(chatMessages.lastChild) chatMessages.removeChild(chatMessages.lastChild); 
                
                const dummyResponse = `Aapka message mila: "${userText}". Agar aap asli jawab chahte hain, toh 'chatbot.js' mein API_ENDPOINT badal dein.`;
                displayMessage(dummyResponse, 'bot');
            }, 1500);
            return;
        }
        
        // --- REAL API CALL ---
        fetch(API_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user_input: userText })
        })
        .then(response => response.json())
        .then(data => {
            if(chatMessages.lastChild) chatMessages.removeChild(chatMessages.lastChild); // 'Typing...' remove
            
            const botResponse = data.response || "Server se theek jawab nahi mila.";
            displayMessage(botResponse, 'bot');
        })
        .catch(error => {
            console.error('API Error:', error);
            if(chatMessages.lastChild) chatMessages.removeChild(chatMessages.lastChild); 
            displayMessage("Network error or API failed.", 'bot');
        });
    }
}

// Ensure the script runs only once the page is fully loaded (Defer functionality)
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeChatbotWidget);
} else {
    initializeChatbotWidget();
}