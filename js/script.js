const caixaprincipal = document.querySelector(".caixa-principal");
const caixaperguntas = document.querySelector(".caixa-perguntas");
const caixaalternativas = document.querySelector(".caixa-alternativas");
const caixaresultado = document.querySelector(".caixa-resultado");
const textoresultado = document.querySelector(".texto-resultado");

const perguntas = [
{

   
    enunciado: "assim que miguel sai do jogo ele se depara com torcedores do outro time",
    alternativa: [
        {
            texto: "ele escolhe correr",
            afirmacao: "afirmação"
        },
        {
            texto:"ele escolhe brigar",
            afirmacao: "afirmação"
        }
        
]
 },

  {
    enunciado: "como o miguel ficou",
    alternativa: [
        {
           texto: "muito machucado",
           afirmacao: "afirmação" 
        },
        {      
        texto: "ganhou a briga",
        afirmacao: "afirmação"
        }
     ]
   },

    {
    enunciado: "depois disso miguel foi pra casa",
    alternativa: [
        {
         texto: "ele dormiu",
         afirmacao: "afirmação"
        },
        {
         texto: "ele comeu pq ele é gordinho",
         afirmacao: "afirmação"
        }
        
     ]
   },

    {
    enunciado: "miguel estava e ficou jogando",
    alternativa: [
        {
         texto: "free fire",
         afirmacao: "afirmação"
        },
        {
         texto: "roblox",
         afirmacao: "afirmação"
        }
     ]
   },
]
   
let atual = 0;
let perguntaatual;
let historiafinal = "";

function mostrapergunta() {
    if(atual >= perguntas.length){
        mostraresultado();
        return;

    }
    perguntaatual = perguntas[atual];
    caixaperguntas.textContent = perguntaatual.enunciado;
    caixaalternativas.textContent = "";
    mostraalternativas();
}

function mostraalternativas(){
for(const alternativa of perguntaatual.alternativas)
    const botaoalternativa = document.createElement("button")
botaoalternativa.textContent = alternativa.texto;
botaoalternativa.addEventListener("click", () => respostaselecionada(alternativa));
caixaalternativas.appendChild(botaoalternativa);
    atual++;
}

function respostaselecionada(opcaoselecionada){
      const afirmacoes = opcaoselecionada.afirmacoes;
      historiafinal = afirmacoes;
    atual++;
    mostrapergunta();
} 
caixaperguntas.textContent = "em 2026...";
textoresultado.textContent = historiafinal;
caixaalternativas.textContent = ""

mostrapergunta(); 





