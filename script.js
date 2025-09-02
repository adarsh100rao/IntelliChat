document.addEventListener('DOMContentLoaded', () => {
  const sidebar = document.getElementById('sidebar');
  const mainContent = document.getElementById('main-content');
  const openBtn = document.getElementById('open-sidebar-btn');
  const closeBtn = document.getElementById('close-sidebar-btn');
  const overlay = document.getElementById('overlay');
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  const chatMessages = document.getElementById('chat-messages');
  const resizer = document.getElementById('resizer');

  // Sidebar toggle
  const openSidebar = () => {
    sidebar.classList.remove('-translate-x-full');
    overlay.classList.remove('hidden');
    if (window.innerWidth >= 640) {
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

  // Resizer
  let isResizing = false;
  resizer.addEventListener('mousedown', (e) => {
    e.preventDefault();
    isResizing = true;
    document.body.classList.add('resizing');

    const handleMouseMove = (moveEvent) => {
      if (!isResizing) return;
      let newWidth = moveEvent.clientX;
      const minWidth = 320, maxWidth = 800;
      if (newWidth < minWidth) newWidth = minWidth;
      if (newWidth > maxWidth) newWidth = maxWidth;
      sidebar.style.width = `${newWidth}px`;
      if (!sidebar.classList.contains('-translate-x-full') && window.innerWidth >= 640) {
        mainContent.style.marginLeft = `${newWidth}px`;
      }
    };
    const handleMouseUp = () => {
      isResizing = false;
      document.body.classList.remove('resizing');
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  });

  // Chat with Gemini API
  const apiKey = "";
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

  const appendMessage = (text, sender) => {
    const wrapper = document.createElement('div');
    const bubble = document.createElement('div');
    bubble.classList.add('p-3', 'rounded-lg', 'max-w-xs', 'break-words');
    if (sender === 'user') {
      wrapper.classList.add('flex', 'justify-end');
      bubble.classList.add('bg-indigo-600', 'text-white');
    } else {
      wrapper.classList.add('flex', 'justify-start');
      bubble.classList.add('bg-gray-200', 'text-gray-800');
    }
    bubble.textContent = text;
    wrapper.appendChild(bubble);
    chatMessages.appendChild(wrapper);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  };

  const getGeminiResponse = async (userMessage) => {
    const typing = document.createElement('div');
    typing.classList.add('flex', 'justify-start', 'typing-indicator');
    typing.innerHTML = `
      <div class="bg-gray-200 text-gray-800 p-3 rounded-lg max-w-xs flex items-center space-x-2">
        <span class="block w-2 h-2 bg-gray-500 rounded-full animate-bounce" style="animation-delay: -0.32s;"></span>
        <span class="block w-2 h-2 bg-gray-500 rounded-full animate-bounce" style="animation-delay: -0.16s;"></span>
        <span class="block w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
      </div>`;
    chatMessages.appendChild(typing);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    try {
      const payload = { contents: [{ parts: [{ text: userMessage }] }] };
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      chatMessages.querySelector('.typing-indicator')?.remove();

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`);
      }
      const result = await response.json();
      const botResponse = result.candidates?.[0]?.content?.parts?.[0]?.text;
      appendMessage(botResponse || "I'm sorry, I couldn't generate a response.", 'bot');
    } catch (err) {
      chatMessages.querySelector('.typing-indicator')?.remove();
      appendMessage("Oops! Something went wrong.", 'bot');
      console.error(err);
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
