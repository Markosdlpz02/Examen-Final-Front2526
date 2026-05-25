import "./styles.css"

type PaginadorParams = {
    next: boolean,
    prev: boolean,
    page: number,
    setPage: (page: number) => void
}

const Paginador = ({next, prev, page, setPage}: PaginadorParams) => {

    return (
        <div className="PaginationContainer">
            {prev &&
                <button onClick={() => { setPage(page - 1) }}>Anterior</button>}
            <p>Estás en la página {page}</p>
            {next &&
                <button onClick={() => { setPage(page + 1) }}>Siguiente</button>}
        </div> 
    )

}

export default Paginador;