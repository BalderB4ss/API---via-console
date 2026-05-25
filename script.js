/* 1. fetch()
- Faz a requisição para a API
- Que neste caso é a url */

function listar() {
    fetch("https://jsonplaceholder.typicode.com/users")
        /* 2. esse .then()
        - Espera a resposta chegar
        - Que é uma linguagem no JS 
        
        - E depois resposta.json()
        - Transforma os dados em Objeto JavaScript */

        .then((resposta) => {
            if (!resposta.ok) {
                throw new Error("Erro na resposta");
            }
            return resposta.json();
        })

        .then(usuarios => {
            // 3. E depois mostra os dados no console()
            const conteiner = document.getElementById("container_dados")
            usuarios.forEach(user => {

                conteiner.innerHTML += `
                    <div>
                    <h2>${user.name}</h2>
                    <p> ${user.email}</p>
                    </div>
                    `
            });
        })
        .catch(error => {
            console.error('Error:', error);
        });
    }







