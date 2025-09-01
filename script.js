document.addEventListener('DOMContentLoaded', () => {
    // Element selectors
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.getElementById('main-content');
    const openBtn = document.getElementById('open-sidebar-btn');
    const closeBtn = document.getElementById('close-sidebar-btn');
    const overlay = document.getElementById('overlay');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');

    // --- Sidebar Toggle Functionality ---
    const openSidebar = () => {
        sidebar.classList.remove('-translate-x-full');
        overlay.classList.remove('hidden');
        // On larger screens, push the main content
        if (window.innerWidth >= 640) { // sm breakpoint in Tailwind
            mainContent.style.marginLeft = `${sidebar.offsetWidth}px`;
        }
    };

    const closeSidebar = () => {
        sidebar.classList.add('-translate-x-full');
        overlay.classList.add('hidden');
        mainContent.style.marginLeft = '0';
    };

    openBtn.addEventListener('click', openSidebar);
    closeBtn.addEventListener('click', closeSidebar);
    overlay.addEventListener('click', closeSidebar);


    // --- Chat Functionality with Gemini API ---
    // WARNING: Do not expose your API key in client-side code in a production environment.
    // This is for demonstration purposes only.
    const apiKey = "AIzaSyDtJpydYmiYf-mwDnOask-Zge0zHpaVPaE";
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

    const appendMessage = (text, sender) => {
        const messageWrapper = document.createElement('div');
        const messageBubble = document.createElement('div');
        messageBubble.classList.add('p-3', 'rounded-lg', 'max-w-xs', 'break-words');

        if (sender === 'user') {
            messageWrapper.classList.add('flex', 'justify-end');
            messageBubble.classList.add('bg-indigo-600', 'text-white');
        } else {
            messageWrapper.classList.add('flex', 'justify-start');
            messageBubble.classList.add('bg-gray-200', 'text-gray-800');
        }
        
        messageBubble.textContent = text;
        messageWrapper.appendChild(messageBubble);
        chatMessages.appendChild(messageWrapper);
        
        // Scroll to the latest message
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const getGeminiResponse = async (userMessage) => {
        // Add a typing indicator for better UX while waiting for the full response
        const typingIndicatorWrapper = document.createElement('div');
        typingIndicatorWrapper.classList.add('flex', 'justify-start', 'typing-indicator');
        typingIndicatorWrapper.innerHTML = `
            <div class="bg-gray-200 text-gray-800 p-3 rounded-lg max-w-xs flex items-center space-x-2">
                <span class="block w-2 h-2 bg-gray-500 rounded-full animate-bounce" style="animation-delay: -0.32s;"></span>
                <span class="block w-2 h-2 bg-gray-500 rounded-full animate-bounce" style="animation-delay: -0.16s;"></span>
                <span class="block w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
            </div>
        `;
        chatMessages.appendChild(typingIndicatorWrapper);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        try {
            const payload = {
                contents: [{ parts: [{ text: userMessage }] }],
            };

            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            
            // Remove typing indicator once response is received
            chatMessages.querySelector('.typing-indicator')?.remove();

            if (!response.ok) {
                const errorBody = await response.json();
                console.error('API Error Body:', errorBody);
                throw new Error(`API request failed with status ${response.status}`);
            }

            const result = await response.json();
            const botResponse = result.candidates?.[0]?.content?.parts?.[0]?.text;
            
            if (botResponse) {
                appendMessage(botResponse, 'bot');
            } else {
                // Handle cases where the response is valid but contains no text
                appendMessage("I'm sorry, I couldn't generate a response for that.", 'bot');
            }

        } catch (error) {
            // Ensure typing indicator is removed on error as well
            chatMessages.querySelector('.typing-indicator')?.remove();
            console.error("Error fetching from Gemini API:", error);
            appendMessage("Oops! Something went wrong. I couldn't connect to the AI. Please check the console for details.", 'bot');
        }
    };
    
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const userMessage = chatInput.value.trim();
        if (userMessage) {
            appendMessage(userMessage, 'user');
            chatInput.value = '';
            getGeminiResponse(userMessage);
        }
    });
});
