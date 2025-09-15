import { createElement } from 'react';
import style from './TaskList.module.css'

export default function TaskList(){

    let taskName = '';
    let listaExibiValor = [];
    let listaExibeElemento = [];

    if(!localStorage.getItem('nomeTarefa')){
        console.log("sem valores no local");
    }
    else{
        taskName = JSON.parse(localStorage.getItem('nomeTarefa'));
        for(let i = 0; i < taskName.length; i++){
            listaExibiValor.push(taskName[i]);
        }
    }

    for(let o = 0; o < listaExibiValor.length; o++){
        listaExibeElemento.push(<span key={o}>{listaExibiValor[o]}</span>)
    }

    return(
        <div className={style.divContainer}>
            <div className='pendentes'>
                <h1>Pendentes</h1>

            </div>
                
            <div className='concluidas'>
                <h1>Concluidas</h1>

            </div>
        </div>
    )
}