// =============================
// BOTÃO ENTRAR
// =============================

const enter = document.getElementById("enter");

enter.addEventListener("click", () => {

    document.getElementById("letter").scrollIntoView({
        behavior: "smooth"
    });

});


// =============================
// CARTA (EFEITO MÁQUINA)
// =============================

const texto = `

[ESPAÇO PARA A CARTA]

`;

const typing = document.getElementById("typing");

let i = 0;

function escrever(){

    if(i < texto.length){

        typing.innerHTML += texto.charAt(i);

        i++;

        setTimeout(escrever,20);

    }

}

const observer = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            escrever();

            observer.disconnect();

        }

    });

});

observer.observe(typing);


// =============================
// CONTADOR
// =============================

// Data do namoro

const startDate = new Date("2026-04-21T00:00:00");

function atualizarContador(){

    const now = new Date();

    const diff = now - startDate;

    const dias = Math.floor(diff / (1000*60*60*24));

    const horas = Math.floor(diff/(1000*60*60)) % 24;

    const minutos = Math.floor(diff/(1000*60)) % 60;

    const segundos = Math.floor(diff/1000) % 60;

    document.getElementById("days").innerHTML=dias;
    document.getElementById("hours").innerHTML=horas;
    document.getElementById("minutes").innerHTML=minutos;
    document.getElementById("seconds").innerHTML=segundos;

}

setInterval(atualizarContador,1000);

atualizarContador();


// =============================
// ANIMAÇÃO DAS FOTOS
// =============================

const cards = document.querySelectorAll(".card");

const reveal = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";

            entry.target.style.transform="translateY(0)";

        }

    });

});

cards.forEach(card=>{

    card.style.opacity="0";

    card.style.transform="translateY(60px)";

    card.style.transition=".8s";

    reveal.observe(card);

});


// =============================
// BRILHO NO TÍTULO
// =============================

setInterval(()=>{

    document.querySelector("h1").classList.toggle("scale-105");

},1200);