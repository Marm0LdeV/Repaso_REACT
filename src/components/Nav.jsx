import { Link } from 'react-router'

const Nav = () =>  { //Se abre la constante NAv que es el componente de navegacion
    return ( //Retorna el código JSX
        <nav className= "bg-blue-600- text-black shadow-md"> {/* Se crea un elemento nav con clases de tailwind CSS para el fondo, color del texto y sombra*/}
        <div className='container mx-auto px-4 py-3 flex justify-between items-center'> <div className='text-lg font-bold'>MyApp</div>
        <ul className ="flex space-x-4">{/* Se crea una lista no ordenada con clases de Tailwind CSS para el diseño flex y espacio entre los elementos */}
        <li> {/* Se crea un elemento de lista para cada enlace de navegación */}
        <Link to="/home" className="hover-text-blue-200">Home</Link>
        </li>
        <li>
            <Link to="/products" className="hover-text-blue-200">Products
            </Link>
        </li>
    </ul>
    </div>
    </nav>

    )

}

export default Nav;