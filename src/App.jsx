import { useState, useEffect } from 'react';
import Formulario from "./components/Formulario";
import CardCita from "./components/CardCita"; // Usamos el nombre original

function App() {
  const [citas, setCitas] = useState(() => {
    const citasLocalStorage = localStorage.getItem('citas');
    return citasLocalStorage ? JSON.parse(citasLocalStorage) : [];
  });

  useEffect(() => {
    localStorage.setItem('citas', JSON.stringify(citas));
  }, [citas]);

  const agregarCita = (cita) => {
    cita.id = Date.now();
    setCitas([...citas, cita]);
  };

  const eliminarCita = (id) => {
    const citasActualizadas = citas.filter(cita => cita.id !== id);
    setCitas(citasActualizadas);
  };

  return (
    <main className="container">
      <Formulario agregarCita={agregarCita} />
      <hr />
      <CardCita citas={citas} eliminarCita={eliminarCita} />
    </main>
  );
}

export default App;