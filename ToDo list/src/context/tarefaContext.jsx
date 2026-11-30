import {useState} from 'react';
import {useEffect} from 'react';
import {createContext} from 'react';

export const TarefaContext = createContext();

export function TarefaProvider({children}){
    const [tarefas, setTarefas] = useState(()=> {
        const tarefasSalvas = localStorage.getItem('tarefas');
        return tarefasSalvas ? JSON.parse(tarefasSalvas) : [];
    });
    useEffect(() => {localStorage.setItem('tarefas', JSON.stringify(tarefas)); },[tarefas]);
    
    function adicionarTarefa(tarefa){
        setTarefas((anteriores) => [...anteriores, tarefa]);
    }

    function excluiTarefa(id){
        setTarefas((anteriores) => anteriores.filter((tarefa) => tarefa.id !== id));
    }

    function mudaStatus(id){
        setTarefas((anteriores) => anteriores.map((tarefa) => tarefa.id === id
            ?{...tarefa, status: !tarefa.status} : tarefa
        ));
    }

    return(
        <TarefaContext.Provider
        value={{tarefas, adicionarTarefa, excluiTarefa, mudaStatus}}
        >{children}</TarefaContext.Provider>
    );
}