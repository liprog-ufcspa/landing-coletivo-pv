import { BrowserRouter } from "react-router-dom"
import AppRoutes from "./Routes"
import Header from "./components/Header/Header"

function App() {

  return (
    <BrowserRouter>
      <Header></Header>
      <AppRoutes></AppRoutes>
    </BrowserRouter>
  )
}

export default App
