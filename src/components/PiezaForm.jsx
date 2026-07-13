const PiezaForm = (props) => {
    return (
        <div className="card shadow-sm mb-4">
            <div className="card-body">
                <h5 className="card-title text-primary mb-3">
                    <i className={`bi ${props.editandoId ? 'bi-pencil-square' : 'bi-plus-circle'} me-2`}></i>
                    {props.editandoId ? 'Editar pieza' : 'Agregar nueva pieza'}
                </h5>

                <div className="row g-3">
                    <div className="col-12 col-sm-6 col-md-4">
                        <label className="form-label small text-muted">Nombre de la pieza</label>
                        <input type="text" className="form-control" placeholder="Ej: Peso chileno 1980"
                            value={props.nombre} onChange={(e) => props.setNombre(e.target.value)} />
                    </div>
                    <div className="col-12 col-sm-6 col-md-2">
                        <label className="form-label small text-muted">Tipo</label>
                        <select className="form-select" value={props.tipo} onChange={(e) => props.setTipo(e.target.value)}>
                            <option value="Moneda">Moneda</option>
                            <option value="Billete">Billete</option>
                        </select>
                    </div>
                    <div className="col-12 col-sm-6 col-md-3">
                        <label className="form-label small text-muted">País de origen</label>
                        <input type="text" className="form-control" placeholder="Ej: Chile"
                            value={props.pais} onChange={(e) => props.setPais(e.target.value)} />
                    </div>
                    <div className="col-12 col-sm-6 col-md-3">
                        <label className="form-label small text-muted">Año de emisión</label>
                        <input type="number" min="1" className="form-control" placeholder="Ej: 1980"
                            value={props.anio} onChange={(e) => props.setAnio(e.target.value)} />
                    </div>
                </div>

                <div className="row g-3 mt-1">
                    <div className="col-12 col-sm-6 col-md-3">
                        <label className="form-label small text-muted">Valor estimado (USD)</label>
                        <input type="number" step="0.01" min="0.01" className="form-control" placeholder="Ej: 15.50"
                            value={props.valor} onChange={(e) => props.setValor(e.target.value)} />
                    </div>
                    <div className="col-12 col-sm-6 col-md-3">
                        <label className="form-label small text-muted">Estado de conservación</label>
                        <select className="form-select" value={props.estado} onChange={(e) => props.setEstado(e.target.value)}>
                            {props.ESTADOS.map((op) => <option key={op} value={op}>{op}</option>)}
                        </select>
                    </div>
                    <div className="col-12 col-sm-6 col-md-3 d-flex align-items-end">
                        <button className="btn btn-primary w-100" onClick={props.onSubmit}>
                            <i className={`bi ${props.editandoId ? 'bi-check-circle-fill' : 'bi-plus-circle-fill'} me-2`}></i>
                            {props.editandoId ? 'Guardar cambios' : 'Agregar pieza'}
                        </button>
                    </div>
                    {props.editandoId &&
                        <div className="col-12 col-sm-6 col-md-3 d-flex align-items-end">
                            <button className="btn btn-outline-secondary w-100" onClick={props.onCancelar}>
                                <i className="bi bi-x-circle me-1"></i>
                                Cancelar edición
                            </button>
                        </div>
                    }
                </div>
            </div>
        </div>
    )
}

export default PiezaForm;
