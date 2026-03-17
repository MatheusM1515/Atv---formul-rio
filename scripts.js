function BemVindo()
{
    alert("Bem vindo ao nosso site de críticas; Navegue e escolha de que tipo de contéudo ou obras você quer ler uma critica sobre.");
}

function mudarTexto(id)
{
    document.getElementById(id).innerHTML=" Nota = 10/10 ";
}

function mudarCor(){
    document.body.style.backgroundColor="rgb(74, 113, 145)"
}

function HabilitarSpoilers() {
  const spoiler = document.getElementById('spoiler');
  const button = document.querySelector('.Spoiler-botao');

  if (spoiler.style.display === 'none') {
    spoiler.style.display = 'block';
    button.textContent = 'Esconder Spoilers';
  } else {
    spoiler.style.display = 'none';
    button.textContent = 'Mostrar Spoilers';
  }
}

function Detalhes(){
    alert("Jeffrey Trump da Silva, é Biologo, tem 37 anos e é um amante da ciência, da cultura e das crianças");
}

let img = document.getElementById("gojo");

gojo.addEventListener("mouseout", function() {
  img.src = "imagens/so-why-does-such-an-iconic-line-have-two-different-v0-f8zfagnm3edc1.jpeg";
});

gojo.addEventListener("mouseover", function() {
   img.src = "imagens/2n03iaxaffnd1.jpeg";
});

let contador = 0;

const botao = document.getElementById('clique');
const cliques = document.getElementById('contador'); 

botao.addEventListener('click', function() {
    contador++;              
    cliques.textContent = contador;
});