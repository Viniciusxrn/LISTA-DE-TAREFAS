import { useState } from 'react';
import './App.css'

function App() {
  
  const[task,setTask]=useState();
  const[count,setCount]=useState(0);
  const[tasks, setTasks]= useState([]); // TASKS VAI SER INICIALIZADO SENDO UM VETOR VAZIO, E EU VOU USANDO A FUNÇÃO PARA IR ATUALIZANDO ESTE VETOR.


  

  const Image = 'book.png';
  const ImageLixo = 'lixeira.png'

  const handleChangeTask = (event) =>
  {
    setTask(event.target.value);
  }
  

  const handleClick = () => 
  {
    let newId = count;
    let newName = task;

    const objeto = {
      idTask : newId,
      nameTask : newName
    }
    
    setTasks([...tasks, objeto]); // ESTOU PUXANDO AS COISAS Q EU JÁ TENHO DENTRO DO VETOR, E JOGANDO UM NOVO OBJETO DENTRO DELE
    console.log(tasks);
    console.log('========================================');
    setCount(count + 1);
  }

  function handleClickRemove(id) {
    setTasks((prevTasks) => {
        return prevTasks.filter((task) => task.idTask !== id);
    });
}

  

  return (
    <div id='app' >
      <h1 id='TITLE' > <img  id='ImageOne'  src={Image} />  </h1>
      <div id='Body'>
        <input  placeholder='NAME TASK'  type='text' onChange={ handleChangeTask }/>
        <button id='ok' onClick={ handleClick }> NEW TASK  </button>
      </div>
      <br />
      <div  >
        {tasks.map((objeto) => (
          <div  className='exitTask' key={objeto.idTask} > - {objeto.nameTask }  <button className='okTwo' onClick={() => handleClickRemove(objeto.idTask)} > <img src={ImageLixo} className='imageLixo' /> </button></div>
        ))}
      </div>
    </div>
  )
}

export default App
