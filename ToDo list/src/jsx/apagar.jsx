//Modulo que apaga tarefas
function apagarTarefa(nome, setTarefas){
    setTarefas((tarefasAnteriores) => tarefasAnteriores.filter((tarefa) => tarefa.nome !== nome));
}
export default apagarTarefa;