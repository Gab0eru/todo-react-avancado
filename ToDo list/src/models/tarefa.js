//Função que cria a tarefa
class Tarefa{
    constructor(nome, descricao){
        this.id = crypto.randomUUID();
        this.nome = nome;
        this.descricao = descricao;
        this.status = false;
    }
}
export default Tarefa;