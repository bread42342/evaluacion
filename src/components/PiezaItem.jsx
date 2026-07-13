const colorTipo = (tipo) => tipo === 'Moneda' ? 'bg-warning text-dark' : 'bg-success';

const colorEstado = (estado) => {
    if (estado === 'Excelente') {
        return 'bg-success'
    } else if (estado === 'Bueno') {
        return 'bg-primary'
    } else if (estado === 'Regular') {
        return 'bg-warning text-dark'
    } else if (estado === 'Malo') {
        return 'bg-danger'
    } else {
        return 'bg-secondary'
    }
};

const PiezaItem = (props) => {
    return (
        <tr>
            <td className="fw-semibold">{props.pieza.nombre}</td>
            <td>
                <span className={`badge ${colorTipo(props.pieza.tipo)}`}>
                    {props.pieza.tipo}
                </span>
            </td>
            <td>{props.pieza.pais}</td>
            <td>{props.pieza.anio}</td>
            <td>${props.pieza.valor}</td>
            <td>
                <span className={`badge ${colorEstado(props.pieza.estado)}`}>
                    {props.pieza.estado}
                </span>
            </td>
            <td>
                <button className="btn btn-sm btn-outline-warning me-2"
                    onClick={() => props.onEditar(props.pieza)}>
                    <i className="bi bi-pencil-fill"></i>
                </button>
                <button className="btn btn-sm btn-outline-danger"
                    onClick={() => props.onEliminar(props.pieza.id)}>
                    <i className="bi bi-trash-fill"></i>
                </button>
            </td>
        </tr>
    )
}

export default PiezaItem;