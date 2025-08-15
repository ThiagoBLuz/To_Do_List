/**
 * @file projetos.js
 * @description Gerencia os projetos e suas funções no localStorage
 */

const listaProjetos = document.getElementById('listaProjetos');
const projetoTarefaSelect = document.getElementById('projetoTarefa');

let projetos = JSON.parse(localStorage.getItem('projetos')) || [];

/**
 * Salva os projetos no localStorage
 */
function salvarProjetos() {
    localStorage.setItem('projetos', JSON.stringify(projetos));
}

/**
 * Adiciona um novo projeto
 * @param {string} nome - Nome do projeto
 */
function adicionarProjeto(nome) {
    if (!nome) return;
    const projeto = { id: Date.now(), nome };
    projetos.push(projeto);
    salvarProjetos();
    renderizarProjetos();
}

/**
 * Remove um projeto pelo ID
 * @param {number} id - ID do projeto
 */
function removerProjeto(id) {
    projetos = projetos.filter(p => p.id !== id);
    salvarProjetos();
    renderizarProjetos();
}

/**
 * Renderiza os projetos na tela
 */
function renderizarProjetos() {
    listaProjetos.innerHTML = '';
    projetoTarefaSelect.innerHTML = '<option value="">Nenhum</option>';

    projetos.forEach(projeto => {
        const li = document.createElement('li');
        li.textContent = projeto.nome;

        const btnExcluir = document.createElement('button');
        btnExcluir.textContent = 'Excluir';
        btnExcluir.onclick = () => removerProjeto(projeto.id);

        li.appendChild(btnExcluir);
        listaProjetos.appendChild(li);

        const option = document.createElement('option');
        option.value = projeto.id;
        option.textContent = projeto.nome;
        projetoTarefaSelect.appendChild(option);
    });
}

document.getElementById('adicionarProjeto').addEventListener('click', () => {
    const input = document.getElementById('nomeProjeto');
    adicionarProjeto(input.value);
    input.value = '';
});

renderizarProjetos();