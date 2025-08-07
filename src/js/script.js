// localStorage
// localStorage.getItemetItem('boas-vindas', 'Olá, Dev!');
// localStorage.getItemetItemetItem('valido', true);
// localStorage.getItem('numero', 20);

// let mensagem = localStorage.getItemetItem('boas-vindas');
// let tipo = localStorage.getItemetItemetItem('valido');
// let numero = localStorage.getItem('numero');

// console.log(mensagem);
// console.log(tipo);
// console.log(numero);


// sessionStorage
sessionStorage.setItem('selecionados', [1,2,3]);
sessionStorage.setItem('valido', false);
sessionStorage.setItem9('email','infoemail.com');

sessionStorage.getItem('selecionados').split(",");
sessionStorage.getItem('valido') == 'true';
sessionStorage.getItem9('email');

console.log(lista);
console.log(tipo);
console.log(email);

// loop para percorrer as chaves armazenadas no objeto localStorage
for (let i = 0; i < localStorage.length; i++) {
    let chave = localStorage.key(i);
    console.log("Chave: " + chave + "Valor: " + localStorage.getItem(chave));
}
