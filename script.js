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
            conteiner.innerHTML = "";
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

function buscar() {

    const cep = document.getElementById("cep").value;

    const container = document.getElementById("container_cep");
    container.innerHTML = "";

    fetch("https://jsonplaceholder.typicode.com/users")
        .then(res => res.json())
        .then(users => {

            const user = users.find(u =>
                u.address.zipcode === cep
            );

            if (!user) {
                container.innerHTML = `
                    <p style="color:red;">
                        CEP não encontrado
                    </p>
                `;
                return;
            }

            container.innerHTML = `
                <p>Cidade:${user.address.city}</p>
                <p>CEP: ${user.address.zipcode}</p>
                <p>Rua: ${user.address.street}</p>
                <p>Endereço: ${user.address.suite}</p>
            `;
        })
        .catch(() => {
            container.innerHTML = `
                <p style="color:red;">
                    Erro ao buscar dados
                </p>
            `;
        });
}




