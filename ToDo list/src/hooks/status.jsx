//função de alternancia de status (hook customizado)
import {useCallback} from 'react';
function useStatus(setTarefas){
    const mudaStatus = useCallback((nome) => {
        setTarefas((tarefasAnteriores) => tarefasAnteriores.map((tarefa)=>
        tarefa.nome === nome ? {...tarefa, status: !tarefa.status} : tarefa))
    }, [setTarefas]);
    return mudaStatus;
}
export default useStatus;