import { BrowserRouter as Router, Routes, Route } from 'react-router'

import Home from './pages/HOme' // Se importa el componente Home desde la carpeta pages
import Login from './pages/Login' // Se importa el componente Login desde pages
import Products from './pages/Products' //Se importa el componente de products desde pages

function App() {
    return(
        <> {/* Se abre un fragmento para envolver los componentes */}
        <Router>
        <Routes>
            <Route path = "/" element={<Login />} />
            <Route path = "/home" element= {<Home/>}/> {/* Se define una ruta para la página de inicio, que renderiza el componente Home */}
            <Route path = "/products" element = {<Products/>}/> 
        </Routes>
        </Router> {/* Se cierra el componente Router */}
        </> /*Se cierra el fragmento */
    )
}

export default App;