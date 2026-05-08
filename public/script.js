let nome = prompt("Digite seu nome:");

let renda = Number(prompt("Digite sua renda mensal:"));

while (isNaN(renda))
{
    renda = Number(prompt("Valor inválido. Digite sua renda mensal:"));
}

let quantidade = Number(prompt("Digite a quantidade de despesas:"));

while (isNaN(quantidade))
{
    quantidade = Number(prompt("Valor inválido. Digite a quantidade de despesas:"));
}

if (quantidade < 1)
{
    quantidade = 1;
}
else if (quantidade > 5)
{
    quantidade = 5;
}

let totalDespesas = 0;

for (let i = 0; i < quantidade; i++)
{
    let despesa = Number(prompt(`Digite o valor da despesa ${i + 1}:`));

    while (isNaN(despesa))
    {
        despesa = Number(prompt("Valor inválido. Digite novamente:"));
    }

    totalDespesas += despesa;
}

let sobra = renda - totalDespesas;

let mensagem;

if (totalDespesas > renda)
{
    mensagem = `Olá, ${nome}! Suas despesas totais são de R$${totalDespesas.toFixed(2)}, o que excede sua renda mensal de R$${renda.toFixed(2)}. Considere revisar seus gastos.`;
}
else if (sobra >= renda * 0.3)
{
    mensagem = `Olá, ${nome}! Suas despesas totais são de R$${totalDespesas.toFixed(2)}, o que está dentro da sua renda mensal de R$${renda.toFixed(2)}. Você contém uma ótima margem de sobra.`;
}
else
{
    mensagem = `Olá, ${nome}! Suas despesas totais são de R$${totalDespesas.toFixed(2)}, o que está dentro da sua renda mensal de R$${renda.toFixed(2)}. Você não tem uma boa margem de sobra, pode melhorar!`;
}

let resultado =
"Nome: " + nome +
"\nRenda: R$ " + renda.toFixed(2) +
"\nDespesas: R$ " + totalDespesas.toFixed(2) +
"\nSobra: R$ " + sobra.toFixed(2) +
"\n" + mensagem;

alert(resultado);

console.log("Resultado detalhado:");
console.log(resultado);