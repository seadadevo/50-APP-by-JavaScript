const toasts = document.getElementById("toasts");
const button = document.getElementById("button");

const messages = ["message 1", "message 2", "message 3", "message 4"];
const types = ["info", "success", "error"];

button.addEventListener("click", createNotify);

function createNotify(message = null, type = null) {
  const notify = document.createElement("div");
  notify.classList.add("toast");
  notify.classList.add(type ? type : getRandomtype());
  notify.innerText = message && getRandomMessage();
  toasts.appendChild(notify);

  setTimeout(() => {
    notify.remove();
  }, 3000);
}

function getRandomtype() {
  return types[Math.floor(Math.random() * types.length)];
}

function getRandomMessage() {
  return messages[Math.floor(Math.random() * messages.length)];
}
