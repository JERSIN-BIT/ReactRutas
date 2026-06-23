
import { Route,Routes } from "react-router-dom"
import Nav from './components/Nav'
import Contact from './components/Contact'
import Paisaje from './components/Paisaje'
import Playa from './components/Playa'


const App = () => {
    return (
        <>
          <Routes>
            <Route path='/' element={<Nav/>}/>

            <Route path='/contact' element={<Contact/>}/>

            <Route path='/Paisaje' element={<Paisaje/>}/>

            <Route path='/Playa' element={<Playa/>}/>


          </Routes>
        </>
    )
}

export default App