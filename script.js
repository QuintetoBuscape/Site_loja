let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

mostrarCarrinho();



function adicionar(nome, preco){

let produto = carrinho.find(item => item.nome === nome);


if(produto){

produto.quantidade++;

}else{

carrinho.push({

nome:nome,

preco:preco,

quantidade:1

});

}


mostrarCarrinho();

}



function remover(nome){

carrinho = carrinho.filter(item => item.nome !== nome);

mostrarCarrinho();

}



function mudarQuantidade(nome, valor){

let produto = carrinho.find(item => item.nome === nome);


if(produto){

produto.quantidade += valor;


if(produto.quantidade <= 0){

remover(nome);

return;

}

}


mostrarCarrinho();

}




function mostrarCarrinho(){

let lista = document.getElementById("carrinhoLista");

let total = document.getElementById("total");



if(carrinho.length === 0){

lista.innerHTML = 
"<p style='text-align:center;color:#777;'>Seu carrinho está vazio.</p>";

total.innerHTML = "Total: R$ 0,00";


localStorage.setItem("carrinho", JSON.stringify(carrinho));

return;

}



lista.innerHTML = "";


let soma = 0;



carrinho.forEach(item =>{


let valor = item.preco * item.quantidade;


soma += valor;



lista.innerHTML += `

<div style="
display:flex;
justify-content:space-between;
align-items:center;
padding:15px;
margin-bottom:10px;
background:#fff8ec;
border-radius:12px;
">


<div>

<strong>${item.nome}</strong>

<br>

${item.quantidade} x R$ ${item.preco.toFixed(2).replace(".",",")}


</div>


<div>

<button onclick="mudarQuantidade('${item.nome}',1)">
➕
</button>


<button onclick="mudarQuantidade('${item.nome}',-1)">
➖
</button>


<button onclick="remover('${item.nome}')">
🗑️
</button>


</div>


</div>

`;

});


total.innerHTML =
"Total: R$ " + soma.toFixed(2).replace(".",",");



localStorage.setItem("carrinho", JSON.stringify(carrinho));


}function finalizarPedido(){


if(carrinho.length === 0){

alert("Seu carrinho está vazio!");

return;

}



let mensagem = "Olá! Quero fazer um pedido:%0A%0A";


let total = 0;



carrinho.forEach(item =>{


let valor = item.preco * item.quantidade;


total += valor;


mensagem += 
item.quantidade + "x " + 
item.nome + 
" - R$ " + 
valor.toFixed(2).replace(".",",") + 
"%0A";


});



mensagem += 
"%0ATotal: R$ " + 
total.toFixed(2).replace(".",",");



window.open(

"https://wa.me/5551997251677?text=" + mensagem,

"_blank"

);



carrinho = [];

localStorage.removeItem("carrinho");


mostrarCarrinho();


}