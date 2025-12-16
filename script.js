//Cotação da moeda do dia.
const USD = 4.87
const EUR = 5.32
const GBP = 6.08
//Pegando os elementos do DOM.
const form = document.querySelector('form');
const amount = document.getElementById('amount');
const currency = document.getElementById('currency');
const footer = document.querySelector('main footer');
const description = document.getElementById('description');
const result = document.getElementById('result');

//Manipulando o input amount para receber apenas números. (sem vírgulas, pontos ou outros caracteres).
amount.addEventListener('input', () => {
    const hashCharactersRegex = /\D+/g
    amount.value = amount.value.replace(hashCharactersRegex, '');
});

//Capturando o evento de submit do formulário. 
form.onsubmit = (event) => {
    event.preventDefault();

    switch (currency.value) {
        case "USD":
            convertCurrency(amount.value, USD, "US$");
            break;
        case "EUR":
            convertCurrency(amount.value, EUR, "€");
            break;
        case "GBP":
            convertCurrency(amount.value, GBP, "£");
            break;
    }
}

//Função para conversão da moeda.
function convertCurrency(amount, price, symbol) {
    try { 
        //Atualiza o conteúdo da cotação.
        description.textContent = `${symbol}1 = ${formatCurrencyBRL(price)} equivalem a:`

        //Calcula o valor total.
        let total = amount * price;


        //Verifica se o total é um número.
        if (isNaN(total)) {
            return alert("Valor inválido para conversão.");
        }

        //Atualiza o conteúdo do resultado.
        result.textContent = formatCurrencyBRL(total);

        //Aplica a classe que mostra o footer.
        footer.classList.add('show-result')

    }catch (error) {
        //Remove a classe que mostra o footer.
        footer.classList.remove('show-result')

        console.log(error)
        alert("Ocorreu um erro na conversão. Tente novamente.")
    }
}

//Formata o valor para o padrão brasileiro de moeda (Real).
function formatCurrencyBRL(value) { 
    //Converte para número para utilizar o toLocaleString e formato no padrão pt-BR.
    return Number(value).toLocaleString('pt-BR', { 
        style: 'currency',
        currency: 'BRL',
    });
}