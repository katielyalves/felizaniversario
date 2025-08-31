// Texto digitado tipo máquina de escrever
const frase = "Hoje é dia de celebrar a vida! 🎉 Que seja um ciclo incrível.";
let i = 0;
function typeWriter() {
  if (i < frase.length) {
    document.getElementById("frase").innerHTML += frase.charAt(i);
    i++;
    setTimeout(typeWriter, 70);
  }
}
window.onload = typeWriter;

// Atualizar ano no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();

// Personalizar nome
document.getElementById("btnNome").addEventListener("click", () => {
  const nome = document.getElementById("nome").value.trim();
  if (nome) {
    document.getElementById("nomeSpan").textContent = nome;
    mostrarToast("Mensagem personalizada atualizada ✅");
  }
});

// Surpresa com balões
document.getElementById("btnSurpresa").addEventListener("click", () => {
  for (let i = 0; i < 15; i++) {
    criarBalao();
  }
});

// Balões subindo
function criarBalao() {
  const balloon = document.createElement("div");
  balloon.classList.add("balloon");
  balloon.style.left = Math.random() * 100 + "vw";
  balloon.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 60%)`;
  document.getElementById("balloons").appendChild(balloon);

  setTimeout(() => {
    balloon.remove();
  }, 4000);
}

// Estilo dos balões
const style = document.createElement("style");
style.innerHTML = `
  .balloon {
    position: fixed;
    bottom: -100px;
    width: 40px;
    height: 50px;
    border-radius: 50%;
    background: pink;
    animation: subir 4s linear forwards;
  }
  @keyframes subir {
    to {
      transform: translateY(-110vh);
    }
  }
`;
document.head.appendChild(style);

// Confete
document.getElementById("btnConfete").addEventListener("click", () => {
  for (let i = 0; i < 100; i++) {
    soltarConfete();
  }
});
function soltarConfete() {
  const confetti = document.createElement("div");
  confetti.classList.add("confetti");
  confetti.style.left = Math.random() * 100 + "vw";
  confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 60%)`;
  document.body.appendChild(confetti);

  setTimeout(() => confetti.remove(), 3000);
}

// Estilo confete
const styleConfete = document.createElement("style");
styleConfete.innerHTML = `
  .confetti {
    position: fixed;
    top: -10px;
    width: 10px;
    height: 10px;
    animation: cair 3s linear forwards;
  }
  @keyframes cair {
    to {
      transform: translateY(110vh) rotate(360deg);
    }
  }
`;
document.head.appendChild(styleConfete);

// Toast (mensagem rápida)
function mostrarToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.style.display = "block";
  setTimeout(() => {
    toast.style.display = "none";
  }, 2000);
}
