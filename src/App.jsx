import { useState } from 'react';
import Titulo from './component/Titulo';
import Descripcion from './component/Descripcion';

export default function App() {
  const [tareas, setTareas] = useState([
    { id: 1, texto: 'Hacer mi tarea' },
  ]);

  const [nuevaTarea, setNuevaTarea] = useState('');

  const handleAgregar = () => {
    if (nuevaTarea.trim() === '') return;
    
    const tareaNueva = {
      id: Date.now(),
      texto: nuevaTarea
    };

    setTareas([...tareas, tareaNueva]);
    setNuevaTarea(''); 
  };

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto', fontFamily: 'Arial, sans-serif', color: 'green' }}>
      <Titulo titulo="Lista de tareas"/>
      
      <main style={{ padding: '20px' }}>
        <h3>Tareas</h3>
        
        <div style={{ marginBottom: '15px', display: 'flex', gap: '10px' }}>
          <input 
            type="text" 
            value={nuevaTarea} 
            onChange={(e) => setNuevaTarea(e.target.value)} 
            placeholder="Nueva tarea"
            style={{ flex: 1, padding: '8px' }}
          />
          <button onClick={handleAgregar} style={{ padding: '8px 12px'}}>
            Agregar
          </button>
        </div>

        <ul style={{ paddingLeft: '20px' }}>
          {tareas.map((tarea) => (
            <li key={tarea.id} style={{ margin: '5px 0' }}>
              {tarea.texto}
            </li>
          ))}
        </ul>
      </main>

      <Descripcion />
    </div>
  );
}