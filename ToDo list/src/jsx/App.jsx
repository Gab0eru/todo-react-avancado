import {useState} from 'react';
import {useContext} from 'react';
import { useMemo } from'react';
import Adicionar from './todo.jsx';
import { TarefaContext } from '../context/tarefaContext.jsx';
import '../css/formulario.css';

function App(){
  const {tarefas, mudaStatus, excluiTarefa} = useContext(TarefaContext);

  const [filtro, setFiltro] = useState('todas');
  
  const tarefasFiltradas = useMemo(() => {
    return tarefas.filter((tarefa) => {
      if (filtro === 'pendentes') return tarefa.status === false;
      if (filtro === 'concluidas') return tarefa.status === true;
      return true;
    })
  }, [tarefas, filtro]);

  return(
    <>
    <div className="page">
      <h1 className="titulo">Lista de Tarefas</h1>
    
      <div className="conteudo">
        <div className="formulario">
          <Adicionar/>
        </div>

        <div className="tarefas">
          <h2 className="titulo">Tarefas existentes
            <select className="btn__filtro" value={filtro} onChange={(e) => setFiltro(e.target.value)}>
              <option value="todas">Todas</option>
              <option value="concluidas">Concluídas</option>
              <option value="pendentes">Pendentes</option>
            </select>  
          </h2>

          <ul id="lista" className="lista">
              {tarefasFiltradas.map((tarefa) => (
            <li key={tarefa.id} class="item" 
              className={tarefa.status ? 'item concluida' : 'item pendente'}>
              <h3 className="item__nome">{tarefa.nome}</h3>
              <p className="item__descricao">{tarefa.descricao}</p>
            
              <div className="btns">
                <button class="btn__status"
                  className={tarefa.status ? 'concluida' : 'pendente'}
                  onClick={()=> mudaStatus(tarefa.id)}>
                  {tarefa.status ? "Concluida" : "Pendente"}
                </button>
                <button className="btn__excluir" onClick={()=> excluiTarefa(tarefa.id)}>X</button>
              </div>
            </li>))}
          </ul>
        </div>
      </div>
    </div>
    </>
  )
};
export default App;