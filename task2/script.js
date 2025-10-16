// Message Constructor
function Message(text, sender) {
  this.text = text;
  this.sender = sender;
}

let messages = []; // Store messages in array

// Send Message Function
function sendMessage() {
  try {
    const input = document.getElementById("userInput");
    const messageText = input.value.trim();
    if (!messageText) throw "Message cannot be empty!";

    // Create user message
    const userMessage = new Message(messageText, "User");
    messages.push(userMessage);
    displayMessage(userMessage);

    input.value = "";

    // Simulate Bot Reply
    setTimeout(() => {
      const replies = [
        "That's interesting! 😊",
        "Tell me more!",
        "I'm just a bot, but I love chatting!",
        "Sounds great!",
        "Wow! 😮",
        "Can you explain more?"
      ];
      const replyText = replies[Math.floor(Math.random() * replies.length)];
      const botMessage = new Message(replyText, "Bot");
      messages.push(botMessage);
      displayMessage(botMessage);
    }, 1000);

  } catch (err) {
    alert("Error: " + err);
  }
}

// Display Messages in Chat Box
function displayMessage(msg) {
  const chatBox = document.getElementById("chatBox");
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("message");
  msgDiv.classList.add(msg.sender === "User" ? "user" : "bot");
  msgDiv.innerText = msg.text;
  chatBox.appendChild(msgDiv);
  chatBox.scrollTop = chatBox.scrollHeight; // auto-scroll
}
