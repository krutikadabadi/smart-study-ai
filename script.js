async function sendMessage() {
  let input = document.getElementById("userInput");
  let message = input.value.trim();
  if (message === "") return;
  let chat = document.getElementById("chatbox");
  chat.innerHTML += "<p><b>You:</b> " + message + "</p>";
  input.value = "";
  chat.innerHTML += '<p id="loading"><b>SmartBuddy:</b> Thinking...</p>';
  try {
    let res = await fetch("/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: message })
    });
    let data = await res.json();
    document.getElementById("loading").remove();
    chat.innerHTML += "<p><b>SmartBuddy:</b> " + data.reply + "</p>";
  } catch (e) {
    document.getElementById("loading").remove();
    chat.innerHTML += "<p><b>SmartBuddy:</b> Backend not connected</p>";
  }
  chat.scrollTop = chat.scrollHeight;
}