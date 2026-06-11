function cadastrar() {

    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("email").value.trim();
    let curso = document.getElementById("curso").value.trim();

    let mensagem = document.getElementById("mensagem");

    if (nome === "" || email === "" || curso === "") {

        mensagem.textContent = "❌ Preencha todos os campos.";
        mensagem.style.color = "red";

        return;
    }

    mensagem.textContent = "✅ Aluno cadastrado com sucesso!";
    mensagem.style.color = "green";

    document.getElementById("nome").value = "";
    document.getElementById("email").value = "";
    document.getElementById("curso").value = "";
}