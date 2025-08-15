/**
 * @file tarefas.js
 * @description Gerencia as tarefas, filtros e persistência
 */

const listaTarefas = document.getElementById('listaTarefas');

let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];

/**
 * Salva as tarefas no localStorage
 */
function salvarTarefas() {
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
}

/**
 * Adiciona uma nova tarefa
 * @param {object} tarefa
 */
function adicionarTarefa(tarefa) {
    tarefas.push(tarefa);
    salvarTarefas();
    renderizarTarefas();
}

/**
 * Remove uma tarefa pelo ID
 * @param {number} id
 */
function removerTarefa(id) {
    tarefas = tarefas.filter(t => t.id !== id);
    salvarTarefas();
    renderizarTarefas();
}

/**
 * Alterna o status concluída/pendente
 * @param {number} id
 */
function alternarStatus(id) {
    const tarefa = tarefas.find(t => t.id === id);
    if (tarefa) {
        tarefa.concluida = !tarefa.concluida;
        salvarTarefas();
        renderizarTarefas();
    }
}

/**
 * Renderiza as tarefas com filtros
 */
function renderizarTarefas() {
    const statusFiltro = document.getElementById('filtroStatus').value;
    const prioridadeFiltro = document.getElementById('filtroPrioridade').value;

    listaTarefas.innerHTML = '';

    tarefas
        .filter(t => statusFiltro === 'todas' || (statusFiltro === 'concluidas' && t.concluida) || (statusFiltro === 'pendentes' && !t.concluida))
        .filter(t => prioridadeFiltro === 'todas' || t.prioridade === prioridadeFiltro)
        .forEach(t => {
            const li = document.createElement('li');
            li.textContent = `${t.titulo} (${t.prioridade}) - ${t.data}`;

            const btnConcluir = document.createElement('button');
            btnConcluir.textContent = t.concluida ? 'Desmarcar' : 'Concluir';
            btnConcluir.onclick = () => alternarStatus(t.id);

            const btnExcluir = document.createElement('button');
            btnExcluir.textContent = 'Excluir';
            btnExcluir.onclick = () => removerTarefa(t.id);

            li.appendChild(btnConcluir);
            li.appendChild(btnExcluir);
            listaTarefas.appendChild(li);
        });
}

document.getElementById('adicionarTarefa').addEventListener('click', () => {
    const titulo = document.getElementById('tituloTarefa').value;
    const descricao = document.getElementById('descricaoTarefa').value;
    const data = document.getElementById('dataTarefa').value;
    const prioridade = document.getElementById('prioridadeTarefa').value;
    const projeto = document.getElementById('projetoTarefa').value;

    if (!titulo) return;

    adicionarTarefa({
        id: Date.now(),
        titulo,
        descricao,
        data,
        prioridade,
        projeto,
        concluida: false
    });

    document.getElementById('tituloTarefa').value = '';
    document.getElementById('descricaoTarefa').value = '';
    document.getElementById('dataTarefa').value = '';
});

document.getElementById('filtroStatus').addEventListener('change', renderizarTarefas);
document.getElementById('filtroPrioridade').addEventListener('change', renderizarTarefas);

renderizarTarefas();