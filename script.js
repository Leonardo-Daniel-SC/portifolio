


const titulo = document.querySelector(".digitando");
function ativarLetra(elemento) {
    const arrTexto = elemento.innerHTML.split("");
    elemento.innerHTML = "";
    arrTexto.forEach((letra, i) => {
        setTimeout(() => {
            elemento.innerHTML += letra;
        }, 75 * i);
    });
}
ativarLetra(titulo);

const ativaMenu = document.getElementById("fa-solid");
const navMenu = document.querySelector(".navegacao__lista")

ativaMenu.addEventListener("click", () => {
    if (ativaMenu.classList.contains("fa-x")) {
        ativaMenu.classList.replace("fa-x", "fa-bars");
    } else {
        ativaMenu.classList.replace("fa-bars", "fa-x");
    }

    if (navMenu.classList.contains("ativado")){
        navMenu.classList.remove("ativado");
    } else {
        navMenu.classList.toggle("ativado");
    }
})

