//Modulo de adionar tarefas (principal)
import {useContext, useState} from 'react';
import { TarefaContext } from '../context/tarefaContext.jsx';
import Tarefa from '../models/tarefa.js';
import '../css/formulario.css';

function Adicionar(){
    const {adicionarTarefa} = useContext(TarefaContext);

    const [todoNome, setTodoNome] = useState('');
    const [todoDescricao, setTodoDescricao] = useState('');

    const criaTodo = (e) => {
        e.preventDefault();

        const tarefa = new Tarefa(todoNome, todoDescricao);
        adicionarTarefa(tarefa);
        setTodoNome('');
        setTodoDescricao('');
    };

    return(
        <>
            <form onSubmit={criaTodo} class="form">
                <p class="p__nome">Tarefa</p>
                <input type="text" value={todoNome} onChange={(e) => setTodoNome(e.target.value)}
                placeholder='Nome da tarefa' required class="form__nome"></input>
                <p class="p__descricao">Descrição da tarefa</p>
                <input type="text" value={todoDescricao} onChange={(e) => setTodoDescricao(e.target.value)}
                placeholder='Breve descrição da tarefa' class="form__descricao"></input>

                <button type="submit" class="form__button">Adicionar</button>
            </form>
        </>
    );
}
export default Adicionar;