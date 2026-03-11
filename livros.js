const formLivro = document.getElementById("formLivros");
const apiurl = "http://localhost:5014/api/Livros";
const apiURL = "http://localhost:5014/api/Autores";  
const divCard = document.getElementById("card")

async function buscarLivros(){
    try{
        const resposta = await fetch(apiurl);
        if (!resposta.ok){
            throw new Error(`Erro HTTP: ${resposta.status}`);
        }
        const dados = await resposta.json();
        divCard.innerHTML = "";   
        dados.forEach(dado => {
        let card = document.createElement("div");
        card.classList.add("card")
        card.innerHTML = `<h2>${dado.titulo}</h2>
         <p>codigo: ${dado.codigo}
         <p>precoFinal: ${dado.precoFinal}
         <p>nomeAutor: ${dado.nomeAutor}`;


        divCard.appendChild(card); 
    });

    } catch (error){
        console.log("erro ao buscar os dados:", error);
    }
}

async function  buscarAutores() {
      try{
        const response = await fetch(apiURL);
        if (!response.ok) throw new Error("Falha ao carregar autores");

            const autores = await response.json();

        console.log("Autores encontrados", autores);

        const selectAutores = document.getElementById("autores");
        selectAutores.innerHTML = "<option value = '' > Selecione um abrigo </option>";

        autores.forEach((dado) => {
        const option = document.createElement("option"); 
        option.value = dado.autorId;
        option.textContent = dado.nome; 
        selectAutores.appendChild(option); 
    });
    

      } catch (error){
        console.error(error);
      }
}


async function cadastrarLivros(event) {
    event.preventDefault();
    const titulo = document.getElementById("titulo").value;
    const codigo = document.getElementById("codigo").value;
    const preco = document.getElementById("preco").value;
    const autorId = document.getElementById("autorId").value;

    try {
        const resposta = await fetch(apiurl, {
            method: "POST", 
            headers: { 
                "Content-Type" : "application/json"
            }, 
            body: JSON.stringify({
                titulo: titulo, 
                codigo: codigo, 
                precobase:preco,
                autorId:autorId
            })
        });

        console.log("Resposta da API: ", resposta);
        if(!resposta.ok){
            throw new Error ("Erro ao cadastrar o livro");
        }

        //const dados = await resposta.json(); 
        console.log("Livro cadastrado com sucesso: "); 
        formLivro.reset();
        await buscarLivros(); 
    } catch(error){
        console.log("Erro ao cadastrar o livro:", error); 
    }
}
formLivro.addEventListener("submit", cadastrarLivros);
buscarLivros(); 

buscarAutores();