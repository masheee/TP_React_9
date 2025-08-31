

const Formulario = () => {
    
  return (
    <>
      <h2 className="text-center my-5">
        Administrador de pacientes de veterinaria
      </h2>
      <div className="card text-center">
        <div className="card-header">
          Llenar el formulario para crear una nueva cita
        </div>
        <div className="card-body bg-info-subtle">
          <form className="p-3">
            <div className="row mb-3 align-items-center">
              <label className="col-sm-3 col-form-label text-end">
                Nombre de mascota:
              </label>
              <div className="col-sm-9">
                <input
                  type="text"
                  className="form-control"
                  placeholder="nombre de mascota"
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
                />
              </div>
            </div>
            <div className="row mb-3 align-items-center">
              <label className="col-sm-3 col-form-label text-end"> Fecha: </label>
              <div className="col-sm-3">
                <input type="date" className="form-control" />
              </div>

              <label className="col-sm-2 col-form-label text-end"> Hora: </label>
              <div className="col-sm-4">
                <input type="time" className="form-control" />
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
                ></textarea>
              </div>
            </div>
          </form>
        </div>
        <div class="card-footer">
          <button className="btn btn-primary my-3" type="submit">
            Agregar nueva cita
          </button>
        </div>
      </div>
    </>
  );
};

export default Formulario;
