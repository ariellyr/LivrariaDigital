
const formCadastro = document.getElementById("formulario");
 const apiURL = "http://localhost:5014/api/Autores"; 
 const divCards = document.getElementById("cards")

async function buscarAutores(){
    try{
        const resposta = await fetch(apiURL);
        if (!resposta.ok){
            throw new Error(`Erro HTTP: ${resposta.status}`);
        }
        const dados = await resposta.json();
        divCards.innerHTML = "";   
        dados.forEach(dado => {
        let card = document.createElement("div");
        card.classList.add("card")
        card.innerHTML = `<h2>${dado.nome}</h2>
         <p>Biografia: ${dado.biografia}`;


        divCards.appendChild(card); 
    });

    } catch (error){
        console.log("erro ao buscar os dados:", error);
    }
}

async function cadastrarAutor(event) {
    event.preventDefault();
    const nome = document.getElementById("nome").value;
    const biografia = document.getElementById("biografia").value;
    const endereco = document.getElementById("endereco").value;

    try {
        const resposta = await fetch(apiURL, {
            method: "POST", 
            headers: { 
                "Content-Type" : "application/json"
            }, 
            body: JSON.stringify({
                nome: nome, 
                biografia: biografia, 
                endereco:endereco
            })
        });

        console.log("Resposta da API: ", resposta);
        if(!resposta.ok){
            throw new Error ("Erro ao cadastrar o autor");
        }

        //const dados = await resposta.json(); 
        console.log("Autor cadastrado com sucesso: "); 
        formCadastro.reset();
        await buscarAutores(); 
    } catch(error){
        console.log("Erro ao cadastrar o autor:", error); 
    }
}
formCadastro.addEventListener("submit", cadastrarAutor);
buscarAutores(); 