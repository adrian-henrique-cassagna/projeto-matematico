import styles from './TaskInput.module.css';

export default function TaskInput(){
    const listaNameTarefa = JSON.parse(localStorage.getItem('nomeTarefa')) || [];

    return (
        <form className='form'>
            <input
            className='input'
             type="text"
             placeholder="Digite sua tarefa..."
            />

            <button type="button" className='button' onClick={() => {

                let nomeTarefa = document.querySelector('.input').value;
                listaNameTarefa.push(nomeTarefa);

                localStorage.setItem('nomeTarefa', JSON.stringify(listaNameTarefa));

                document.querySelector('.input').value = '';
                location.reload()
                
            }}>Adicionar</button>
        </form>
    )
};