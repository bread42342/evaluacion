const Buscador = (props) => {
    return (
        <div className="card shadow-sm mb-4">
            <div className="card-body">
                <h6 className="text-muted mb-3">
                    <i className="bi bi-search me-2"></i>
                    Buscar piezas
                </h6>
                <div className="row g-3">
                    <div className="col-12 col-md-6">
                        <input type="text" className="form-control" placeholder="Buscar por nombre..."
                            value={props.buscarNombre} onChange={(e) => props.onBuscarNombre(e.target.value)} />
                    </div>
                    <div className="col-12 col-md-6">
                        <input type="text" className="form-control" placeholder="Buscar por país..."
                            value={props.buscarPais} onChange={(e) => props.onBuscarPais(e.target.value)} />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Buscador;
