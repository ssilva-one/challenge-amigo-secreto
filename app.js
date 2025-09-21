//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
//function adicionarAmigo() {
 
//let nomeAmigo = document.querySelector("input").value;
//if (nomeAmigo == "Ana" alert("Em branco"));

//}

// INICIO DO CHALLENGE ONE 18/09/2025 
amigos = [];

function adicionarAmigo() {
    let nomeAmigo =  document.querySelector("input").value;
     // não permitir em branco 
    if (nomeAmigo == "")
      {alert("Por favor, insira um nome.");}
    else {
       // permitir somente letras e nome com no minimo 3 caracteres, exemplo: Ana
       if (!/^[A-Za-zÀ-ÖØ-öø-ÿ]+$/.test(nomeAmigo) || (nomeAmigo.length) < '3') {
         alert("Informe um nome válido"); }
       else {
               // checar se nome já foi incluido
               if (amigos.includes(nomeAmigo)){
                  alert("Esse nome já foi adicionado!") ;
               }
               // adicionar nomeAmigo na lista
               else {
               amigos.push(nomeAmigo);  
               let displayAmigos = document.querySelector('.name-list');
               displayAmigos.innerHTML = amigos;
               }
            }
    }
    limparCampo();
    let displaySorteado = document.querySelector('.result-list');
    displaySorteado.innerHTML = '' ;
    

 }

 

function limparCampo(){
    nomeAmigo = document.querySelector('input');
    nomeAmigo.value = '';
}

function limparLista(){
    amigos = [];
}

function sortearAmigo() {
    // checar se existe ao menos 2 nomes
    if (amigos.length < 2) {
      alert("Informe ao menos 2 nomes de Amigos para o sorteio!");}
    else{
      // numero aleatorio considerando a qtd de amigos informados
      let numeroAleatorio = Math.floor(Math.random() * amigos.length);

      // amigo sorteado
      let amigoSorteado = amigos[numeroAleatorio];
      
      // apos o sorteio, limpar a lista de amigos
      limparLista(); 
      let displayAmigos = document.querySelector('.name-list');
      displayAmigos.innerHTML = '' ;
       
      let displaySorteado = document.querySelector('.result-list');
      displaySorteado.innerHTML = `O seu amigo secreto é: ${amigoSorteado}` ;

   }
}

  
  