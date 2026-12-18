const cadastro = document.querySelector("#cadastro")
const nome = document.querySelector("#nome")
const nascimento = document.querySelector("#nascimento")
const cpf = document.querySelector("#cpf")
const email = document.querySelector("#email")
const regulamento = document.querySelector("#regulamento")
const aviso = document.querySelector("#aviso")

function verificarIdade() {
    let dataAtual = new Date()
    let dataNasc = new Date(nascimento.value)

    let idade = dataAtual.getFullYear() - dataNasc.getFullYear()
    if (idade<16) {
        return true
    }
}

function marcarErro(input) {
    input.classList.add("erro")
}

function removerErro(input) {
    input.classList.remove("erro")
}

cadastro.addEventListener("submit", (evento) => {
    evento.preventDefault()
    aviso.style.color = "red"
    
    removerErro(nome)
    removerErro(cpf)
    removerErro(email)
    removerErro(nascimento)

    if (nome.value.trim()=="" || !nome.value.includes(" ")) {
        marcarErro(nome)
        aviso.textContent = "Digite o seu nome completo"
    } else if (cpf.value.trim()=="" || !cpf.value.includes(".") || !cpf.value.includes("-")) {
        marcarErro(cpf)
        aviso.textContent = "Informe um CPF válido"
    } else if (!email.value.includes("@" || !email.value.includes("."))) {
        marcarErro(email)
        aviso.textContent = "Informe um e-mail válido"
    } else if (!nascimento.value || !Date.parse(nascimento.value)) {
        marcarErro(nascimento)
        aviso.textContent = "Insira uma data de nascimento válida"
    } else if (verificarIdade()) {
        marcarErro(nascimento)
        aviso.textContent = "O usuário tem menos de 16 anos"
    } else if (!regulamento.checked) {
        aviso.textContent = "Aceite os regulamentos"
    } else {
        aviso.style.color = "green"
        aviso.textContent = `Cadastro realizado com sucesso, ${nome.value}!`
    }
})


