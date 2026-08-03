

function escrevendoLetra(){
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
}
escrevendoLetra();

function meunuMobile() {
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
}
meunuMobile();

function paineisSobreMim(){
    const divExperiencia = document.querySelectorAll(".experiencia__conteudo div");
    const liExperiencia = document.querySelectorAll(".experiencia__conteudo ul li");
    const divEducacao = document.querySelectorAll(".educacao__conteudo div");
    const liEducacao = document.querySelectorAll(".educacao__conteudo ul li");

    divExperiencia[0].classList.add("ativo");
    liExperiencia[0].classList.add("ativo");
    divEducacao[0].classList.add("ativo");
    liEducacao[0].classList.add("ativo");

    function slideShow(index){
        divExperiencia.forEach((div) => {
            div.classList.remove("ativo");
        });
        liExperiencia.forEach((botao) => {
            botao.classList.remove("ativo");
        });
        divExperiencia[index].classList.add("ativo");
        liExperiencia[index].classList.add("ativo");
    }

    function slideShow2(index){
        divEducacao.forEach((div) => {
            div.classList.remove("ativo");
        });
        liEducacao.forEach((botao) => {
            botao.classList.remove("ativo");
        });
        divEducacao[index].classList.add("ativo");
        liEducacao[index].classList.add("ativo");
    }

    liExperiencia.forEach((event, index) => {
        event.addEventListener("click", () => {
            slideShow(index);
        });
    });
    liEducacao.forEach((event, index) => {
        event.addEventListener("click", () => {
            slideShow2(index);
        });
    });
}
paineisSobreMim();