import { useState } from 'react';

const Formulario = ({ agregarCita }) => {
  const [formulario, setFormulario] = useState({
    nombreMascota: '',
    nombreDueno: '',
    fecha: '',
    hora: '',
    sintomas: '',
  });

  const handleChange = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Verificamos si algún valor del formulario está vacío
    if (Object.values(formulario).some(value => value.trim() === '')) {
      alert('Complete los datos');
      return; // Detenemos la ejecución si hay campos vacíos
    }
    
    agregarCita(formulario);
    setFormulario({
      nombreMascota: '',
      nombreDueno: '',
      fecha: '',
      hora: '',
      sintomas: '',
    });
  };

  return (
    <>
      <h2 className="text-center my-5">
        Administrador de pacientes de veterinaria
      </h2>
      <div className="card text-center">
        <div className="card-header">
          <p>Llenar el formulario para crear una nueva cita</p>
        </div>
        <div className="card-body bg-info-subtle">
          <form id="formularioCitas" className="p-3" onSubmit={handleSubmit}>
            <div className="row mb-3 align-items-center">
              <label className="col-sm-3 col-form-label text-end">
                Nombre de mascota:
              </label>
              <div className="col-sm-9">
                <input
                  type="text"
                  className="form-control"
                  placeholder="nombre de mascota"
                  name="nombreMascota"
                  value={formulario.nombreMascota}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="row mb-3 align-items-center">
              <label className="col-sm-3 col-form-label text-end">
                Nombre del dueño:
              </label>
              <div className="col-sm-9">
                <input
                  type="text"
                  className="form-control"
                  placeholder="nombre de dueño"
                  name="nombreDueno"
                  value={formulario.nombreDueno}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="row mb-3 align-items-center">
              <label className="col-sm-3 col-form-label text-end"> Fecha: </label>
              <div className="col-sm-3">
                <input
                  type="date"
                  className="form-control"
                  name="fecha"
                  value={formulario.fecha}
                  onChange={handleChange}
                />
              </div>
              <label className="col-sm-2 col-form-label text-end"> Hora: </label>
              <div className="col-sm-4">
                <input
                  type="time"
                  className="form-control"
                  name="hora"
                  value={formulario.hora}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="row mb-3 align-items-center">
              <label className="col-sm-3 col-form-label text-end">
                Síntomas:
              </label>
              <div className="col-sm-9">
                <textarea
                  className="form-control"
                  placeholder="describir síntomas"
                  name="sintomas"
                  value={formulario.sintomas}
                  onChange={handleChange}
                ></textarea>
              </div>
            </div>
          </form>
        </div>
        <div>
          <button className="btn btn-primary my-3" form="formularioCitas" type="submit">
            Agregar nueva cita
          </button>
        </div>
      </div>
    </>
  );
};

export default Formulario;