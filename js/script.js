const caixaprincipal = document.querySelector(".caixa-principal");
const caixaperguntas = document.querySelector(".caixa-perguntas");
const caixaalternativas = document.querySelector(".caixa-alternativas");
const caixaresultado = document.querySelector(".caixa-resultado");
const textoresultado = document.querySelector(".texto-resultado");

const perguntas = [
   {
    enunciado: "assim que miguel sai do jogo ele se depara com torcedores do outro time",
    alternativa: [
        "ele escolhe correr",
        "ele escolhe brigar"
        
]
 },

  {
    enunciado: "como o miguel ficou",
    alternativa: [
        "muito machucado",
        "ganhou a briga"
        
     ]
   },

    {
    enunciado: "depois disso miguel foi pra casa",
    alternativa: [
        "ele dormiu",
        "ele comeu pq ele é gordinho"
        
     ]
   },

    {
    enunciado: "miguel estava e ficou jogando",
    alternativa: [
        "free fire",
        "roblox"
        
     ]
   },
]
   
let atual = 0;
let perguntaatual;

function mostrapergunta() {
    perguntaatual = perguntas[atual];
    caixaperguntas.textContent = perguntaatual.enunciado;
}

mostrapergunta();


