//implementa a lógica de alternância de status
//mudando as classes CSS do botão (<a>) e da 
//imagem (<div class="dashboard__item__img">)
//
//
//objetivo é alternar o status de aluguel/devolução dos jogos
//o "botão" é, na verdade, uma tag de link (<a>) que foi estilizada para parecer um botão
//localizar o botão ppelo atributo onclick
//pois ele carrega a função que você está interessado em manipular
//localizá-lo de forma eficiente usando uma combinação do ID do item do jogo e a Classe do botão
//
//A função recebe o id (1, 2 ou 3) 
// e o transforma no ID de elemento completo (game-1, game-2, etc.)
// usando const idJogo = \game-${id}`;`.
//
//Seleção de Elementos:
//document.getElementById(idJogo) pega o item principal (<li>).
//gameElement.querySelector(...) encontra o botão (<a>) 
// e o container da imagem (<div>) específicos dentro daquele item

function alterarStatus(id) {
    // 1. Usa o 'id' passado para selecionar o elemento <li> pai
    const itemJogo = document.getElementById(`game-${id}`);
    
    // 2. Seleciona o botão e o container da imagem DENTRO do <li>
    const botao = itemJogo.querySelector('.dashboard__item__button');
    const containerImagem = itemJogo.querySelector('.dashboard__item__img');

    // 3. Lógica de Alternância
    if (botao.classList.contains('dashboard__item__button--return')) {
        // AÇÃO: DEVOLVER (Mudar para status "Alugar")
        
        botao.classList.remove('dashboard__item__button--return');
        botao.textContent = 'Alugar';
        
        containerImagem.classList.remove('dashboard__item__img--rented');
        
    } else {
        // AÇÃO: ALUGAR (Mudar para status "Devolver")
        
        botao.classList.add('dashboard__item__button--return');
        botao.textContent = 'Devolver';
        
        containerImagem.classList.add('dashboard__item__img--rented');
    }
}