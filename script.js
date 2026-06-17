const capInput = document.getElementById("cep");
const btnBuscar = document.getElementById("btnBuscar");
const mensagem = document.getElementById("mensagem");

btnBuscar.addEventListener("click", buscarEndereco);
capInput.addEventListener("blur", buscarEndereco);

function buscarEndereco(){
    let cep = capInput.value;

    //remove tudo que for número
    cep = cep.replace(/\D/g, "");

    if (cep.length === 0){
        return
    }

    if (cep.length !== 8){
        mostrarMensagem("Digite um CEP válido com 8 números.", "erro");
        limparCampos();
        return;
    }

    mostrarMensagem("Buscando endereço...", "Sucesso");

    fetch('https://viacep.com.br/ws/${cep}/json/')
    .then(function(resposta){
        return resposta.json();
    })
    .then(function(dados){
        if (dados.erro) {
            mostrarMensagem("CEP não encontrado.", "erro");
            limparCampos();
            return;
        }

        document.getElementById("rua").value = dados.logradouro;
        document.getElementById("bairro").value = dados.bairro;
        document.getElementById("cidade").value = dados.localidade;
        document.getElementById("estado").value = dados.uf;

        mostrarMensagem("Endereço encontrado!", "Sucesso");
    })
}

    function mostrarMensagem(texto, tipo){
        mensagem.className = "mensagem" + tipo;
        mensagem.innerText = texto;
    }

function limparCampos(){
    document.getElementById("rua").value = "";
    document.getElementById("bairro").value = "";
    document.getElementById("cidade").value = "";
    document.getElementById("estado").value = "";
}


