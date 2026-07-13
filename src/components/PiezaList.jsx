import { useState, useEffect } from "react";
import PiezaItem from './PiezaItem'
import PiezaForm from './PiezaForm'
import Buscador from './Buscador'

const ESTADOS = ['Malo', 'Regular', 'Bueno', 'Excelente'];
const ITEMS_POR_PAGINA = 5;

const PiezaList = () => {

    const [piezas, setPiezas] = useState(() => {
        const guardado = localStorage.getItem('piezas')
        return guardado ? JSON.parse(guardado) : []
    })

    useEffect(() => {
        localStorage.setItem('piezas', JSON.stringify(piezas))
    }, [piezas])

    const [nombre, setNombre] = useState("")
    const [tipo, setTipo] = useState("Moneda")
    const [pais, setPais] = useState("")
    const [anio, setAnio] = useState("")
    const [valor, setValor] = useState("")
    const [estado, setEstado] = useState("Bueno")
    const [error, setError] = useState("")
    const [editandoId, setEditandoId] = useState(null)

    const [buscarNombre, setBuscarNombre] = useState("")
    const [buscarPais, setBuscarPais] = useState("")

    const [paginaActual, setPaginaActual] = useState(1)

    const limpiarForm = () => {
        setNombre("")
        setTipo("Moneda")
        setPais("")
        setAnio("")
        setValor("")
        setEstado("Bueno")
        setEditandoId(null)
        setError("")
    }

    const agregarOEditar = () => {
        setError("")
        const anioActual = new Date().getFullYear()
        const anioNum = Number(anio)
        const valorNum = Number(valor)

        if (!nombre.trim() || !pais.trim() || !anio || !valor) {
            setError("Faltan campos por llenar")
            return
        }
        if (anioNum <= 0 || anioNum > anioActual) {
            setError("Año inválido")
            return
        }
        if (valorNum <= 0) {
            setError("El valor tiene que ser mayor a 0")
            return
        }
        const duplicado = piezas.some((p) => p.nombre.toLowerCase() === nombre.trim().toLowerCase() && p.anio === anioNum && p.id !== editandoId)
        if (duplicado) {
            setError("Esa pieza ya existe")
            return
        }

        if (editandoId) {
            setPiezas(piezas.map((p) => {
                if (p.id === editandoId) {
                    return {
                        id: p.id,
                        nombre: nombre.trim(),
                        tipo: tipo,
                        pais: pais.trim(),
                        anio: anioNum,
                        valor: valorNum,
                        estado: estado
                    }
                } else {
                    return p
                }
            }))
        } else {
            const nuevaPieza = {
                id: Date.now(),
                nombre: nombre.trim(),
                tipo: tipo,
                pais: pais.trim(),
                anio: anioNum,
                valor: valorNum,
                estado: estado
            }
            setPiezas(piezas.concat(nuevaPieza))
        }

        limpiarForm()
    }

    const editarPieza = (pieza) => {
        setNombre(pieza.nombre)
        setTipo(pieza.tipo)
        setPais(pieza.pais)
        setAnio(pieza.anio)
        setValor(pieza.valor)
        setEstado(pieza.estado)
        setEditandoId(pieza.id)
    }

    const eliminarPieza = (id) => {
        setPiezas(piezas.filter((p) => p.id !== id))
    }

    const piezasFiltradas = piezas.filter((p) =>
        p.nombre.toLowerCase().includes(buscarNombre.trim().toLowerCase()) &&
        p.pais.toLowerCase().includes(buscarPais.trim().toLowerCase())
    )

    const handleBuscarNombre = (valorTexto) => {
        setBuscarNombre(valorTexto)
        setPaginaActual(1)
    }
    const handleBuscarPais = (valorTexto) => {
        setBuscarPais(valorTexto)
        setPaginaActual(1)
    }

    let totalPaginas = Math.ceil(piezasFiltradas.length / ITEMS_POR_PAGINA)
    if (totalPaginas < 1) {
        totalPaginas = 1
    }

    useEffect(() => {
        if (paginaActual > totalPaginas) {
            setPaginaActual(totalPaginas)
        }
    }, [totalPaginas, paginaActual])

    const inicio = (paginaActual - 1) * ITEMS_POR_PAGINA
    const piezasPagina = piezasFiltradas.slice(inicio, inicio + ITEMS_POR_PAGINA)

    let ultimoItem = inicio + ITEMS_POR_PAGINA
    if (ultimoItem > piezasFiltradas.length) {
        ultimoItem = piezasFiltradas.length
    }

    const numerosDePagina = []
    for (let i = 1; i <= totalPaginas; i++) {
        numerosDePagina.push(i)
    }

    const irAPagina = (num) => {
        if (num < 1 || num > totalPaginas) return
        setPaginaActual(num)
    }

    return (
        
        <div className="bg-light justify text-center min-vh-100">
    <nav className="navbar navbar-dark bg-primary mb-4 shadow-sm">
        <div className="container justify-content-center">
            <span className="navbar-brand mb-0 h1 w-100 text-center mx-0">
                <i className="text-muted py-4">Catálogo de Colección Numismática</i>
            </span>
        </div>
    </nav>

            <div className="container">

                {error &&
                    <div className="alert alert-danger d-flex align-items-center" role="alert">
                        <i className="bi bi-exclamation-triangle-fill me-2"></i>
                        {error}
                    </div>
                }

                <PiezaForm
                    nombre={nombre} setNombre={setNombre}
                    tipo={tipo} setTipo={setTipo}
                    pais={pais} setPais={setPais}
                    anio={anio} setAnio={setAnio}
                    valor={valor} setValor={setValor}
                    estado={estado} setEstado={setEstado}
                    ESTADOS={ESTADOS}
                    editandoId={editandoId}
                    onSubmit={agregarOEditar}
                    onCancelar={limpiarForm}
                />

                <Buscador
                    buscarNombre={buscarNombre}
                    buscarPais={buscarPais}
                    onBuscarNombre={handleBuscarNombre}
                    onBuscarPais={handleBuscarPais}
                />

                <div className="card shadow-sm mb-4">
                    <div className="card-body">
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="table-primary">
                                    <tr>
                                        <th>Nombre</th>
                                        <th>Tipo</th>
                                        <th>País</th>
                                        <th>Año</th>
                                        <th>Valor</th>
                                        <th>Estado</th>
                                        <th>Acciones</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {piezasFiltradas.length === 0 &&
                                        <tr>
                                            <td colSpan="7" className="text-center text-muted py-4">
                                                <i className="bi bi-inbox fs-3 d-block mb-2"></i>
                                                No se encontraron piezas
                                            </td>
                                        </tr>
                                    }
                                    {piezasPagina.map((pieza) => (
                                        <PiezaItem
                                            key={pieza.id}
                                            pieza={pieza}
                                            onEditar={editarPieza}
                                            onEliminar={eliminarPieza}
                                        />
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {piezasFiltradas.length > 0 &&
                            <nav className="d-flex flex-wrap justify-content-center justify-content-md-between align-items-center mt-3">

                                <ul className="pagination mb-0 flex-wrap">
                                    <li className={`page-item ${paginaActual === 1 ? 'disabled' : ''}`}>
                                        <button className="page-link" onClick={() => irAPagina(paginaActual - 1)}>
                                            <i className="bi bi-chevron-left"></i>
                                        </button>
                                    </li>
                                    {numerosDePagina.map((num) => (
                                        <li key={num} className={`page-item ${paginaActual === num ? 'active' : ''}`}>
                                            <button className="page-link" onClick={() => irAPagina(num)}>
                                                {num}
                                            </button>
                                        </li>
                                    ))}
                                    <li className={`page-item ${paginaActual === totalPaginas ? 'disabled' : ''}`}>
                                        <button className="page-link" onClick={() => irAPagina(paginaActual + 1)}>
                                            <i className="bi bi-chevron-right"></i>
                                        </button>
                                    </li>
                                </ul>
                            </nav>
                        }
                    </div>
                </div>

            </div>
        </div>
    )
}

export default PiezaList;