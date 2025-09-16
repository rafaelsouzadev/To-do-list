// Pega os elementos
const input = document.getElementById("nova-tarefa");
const botao = document.getElementById("adicionar");
const lista = document.getElementById("lista-tarefas");

// Função para adicionar tarefa
function adicionarTarefa() {
    const texto = input.value.trim();
    if (texto === "") return;

    const li = document.createElement("li");
    li.textContent = texto;
    lista.appendChild(li);

    // animação
    setTimeout(() => {
        li.classList.add("aparecer");
    }, 10);

    input.value = "";
}

// Clique no botão
botao.addEventListener("click", adicionarTarefa);

// Pressionar Enter
input.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        adicionarTarefa();
    }
});
