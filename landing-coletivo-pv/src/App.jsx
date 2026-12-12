import { BrowserRouter } from "react-router-dom"
import AppRoutes from "./routes"
import Header from "./components/Header/Header"
import Footer from "./components/Footer/Footer"
import WorkshopCardHome from './components/WorkshopCardHome/WorkshopCardHome'

function App() {

  return (
    // <BrowserRouter>
    //   <Header></Header>
    //   <main>
    //     <AppRoutes></AppRoutes>
    //   </main>
    //   <Footer></Footer>
    // </BrowserRouter>

    <WorkshopCardHome activityName="Teste" />
  )
}

export default App
