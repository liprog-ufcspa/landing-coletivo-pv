import {Routes, Route} from 'react-router-dom'
import Home from '../pages/Home'
import Workshops from '../pages/Workshops'
import Events from '../pages/Events'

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
    
