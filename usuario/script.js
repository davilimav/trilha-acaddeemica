// remover tag ao clicar no botão "x"
document.addEventListener("click", function(e) {
  if (
    e.target.tagName === "BUTTON" &&
    e.target.parentElement.parentElement.id === "tags"
  ) {
    e.target.parentElement.remove();
  }
});

// adicionar tag
function addTag() {
  const tag = prompt("Digite um interesse:");
  if (!tag) return;

  const container = document.getElementById("tags");

  const span = document.createElement("span");
  span.innerHTML = `${tag} <button>x</button>`;

  container.appendChild(span);
}// remover tag ao clicar no botão "x"
document.addEventListener("click", function(e) {
  if (
    e.target.tagName === "BUTTON" &&
    e.target.parentElement.parentElement.id === "tags"
  ) {
    e.target.parentElement.remove();
  }
});

// adicionar tag
function addTag() {
  const tag = prompt("Digite um interesse:");
  if (!tag) return;

  const container = document.getElementById("tags");

  const span = document.createElement("span");
  span.innerHTML = `${tag} <button>x</button>`;

  container.appendChild(span);
}