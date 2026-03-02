let mario = document.querySelector('.mario');
let cano = document.querySelector('.cano');
let nuvem = document.querySelector('.nuvem');
let telaFim = document.querySelector('.fim');
let botaoReiniciar = document.querySelector('.reiniciar');


console.log(' ====== Parada01 ======');
console.log('Mario:',mario);
console.log('Cano:',cano);
console.log('Nuvem:',nuvem);
console.log('Botão:',botaoReiniciar);

function pular(){

    mario.classList.add('pular'); 
setTimeout(function(){
        mario.classList.remove('pular')
    }, 500)

}
document.addEventListener('keydown',function(){
    console.log('Tecla pressionada! Chamada função pular()')

    pular()
})
console.log("====INICIANDO O LOOP ====");
console.log("agora o jogo vai começar a verificar colisao");

let loopDOJogo=setInterval(function(){
    let posicaoCano =cano.offsetLeft;

    let posicaoMario=+window.getComputedStyle(mario).bottom.replace('px','');
    console.log('cano:',posicaoCano,'Mario',posicaoMario);

})