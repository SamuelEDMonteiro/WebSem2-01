function salvarItem(){
    // obtem o item inserido pelo usuario
    const item = document.getElementById('item').valor;

    // verifica se o item nao esta vazia
    if(item !== '') {
        // obtem a lista existente ao localStorage ou crua uma lista
        let lista = JSON.parse(localStorage.getItem('lista')) || [];
        // adciona o novo item à lista
        lista.push(item);
        // armzazema a lista atualizada no localStorage
        localStorage.setItem('lista', JSON.stringify(lista));
        // limpa o campo da entrafa
        document.getElementById('item').value = '';
    }
}

function visualizarLista(){
    // obtem a lista armazenada no localStorage
    const lista = JSON.parse(localStorage.getItem('lista')) || [];
    // seleciona o elemento ul para exibir a lista
    const listaHtml = document.getElementById('lista');
    // lista o conteudo da lista HTML
    listaHtml.innerHTML = '';

    // percorre cada item da lista
    lista.forEach(item => {
        // cria um elemento li para cada item
        constli = document.createElement('li');
        // define o conteudo do elemento li como o item
        li.textContent = item;
        // adiciona o elemento li à lista HTML
        lista.listaHtml.appendChild(li);
    });
}

function limparLista(){
    // remove a lista do localStorage
    localStorage.removeItem('lista');
    // lista a lista exibida na pagina
    document.getElementById('lsita').innerHTML = '';
}