import {Routes, Route} from 'react-router-dom'
import Home from '../Pages/Home'
import Workshops from '../Pages/Workshops'
import Events from '../Pages/Events'

function AppRoutes() {
    return (
        <Routes>
            <Route path='/' element={<Home />}></Route>
            <Route path='/oficinas' element={<Workshops  />}></Route>
            <Route path='/eventos' element={<Events />}></Route>
        </Routes>
    )
}

export default AppRoutes
    
