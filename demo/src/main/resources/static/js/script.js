 document.addEventListener("DOMContentLoaded", () => {
    carregarProjetos();
    configurarFormulario();
});

function carregarProjetos() {
    fetch('/api/projetos')
        .then(response => response.json())
        .then(projetos => {
            const container = document.getElementById('lista-projetos');
            container.innerHTML = '';

            projetos.forEach(proj => {
                const card = document.createElement('div');
                card.classList.add('card-projeto');
                card.innerHTML = `
                    <h3>${proj.titulo}</h3>
                    <p>${proj.descricao}</p>
                    <span>${proj.tecnologia}</span>
                    <a href="${proj.linkGithub}" target="_blank">Ver Repositório GitHub</a>
                `;
                container.appendChild(card);
            });
        })
        .catch(error => console.error('Erro ao carregar projetos:', error));
}

function configurarFormulario() {
    const form = document.getElementById('form-contato');
    const resposta = document.getElementById('resposta-formulario');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const dados = {
            nome: document.getElementById('nome').value,
            email: document.getElementById('email').value,
            texto: document.getElementById('texto').value
        };

        fetch('/api/contato', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dados)
        })
        .then(response => response.text())
        .then(mensagemSucesso => {
            resposta.textContent = mensagemSucesso;
            form.reset();
        })
        .catch(error => {
            console.error('Erro:', error);
            resposta.textContent = "Erro ao enviar mensagem. Verifique se o backend está rodando.";
            resposta.style.color = "#d11124";
        });
    });
}