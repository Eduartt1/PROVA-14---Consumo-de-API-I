const btnBuscar = document.getElementById("btnBuscar")
const resultado = document.getElementById("resultado")

btnBuscar.addEventListener("click", buscarUsuarios)

async function buscarUsuarios() {
    resultado.innerHTML = ""

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users")

        if (!response.ok) {
            throw new Error("Erro ao buscar os dados da API")
        }

        const dados = await response.json()

        dados.forEach(function (usuario) {
            const div = document.createElement("div")
            div.classList.add("usuario")

            const nome = document.createElement("p")
            nome.textContent = "Nome: " + usuario.name

            const email = document.createElement("p")
            email.textContent = "Email: " + usuario.email

            div.appendChild(nome)
            div.appendChild(email)

            resultado.appendChild(div)
        });

    } catch (error) {
        const erro = document.createElement("p")
        erro.classList.add("erro")
        erro.textContent = "Erro ao buscar os dados. API não está respondendo.";
        resultado.appendChild(erro)
    }
}
