
import { Route,Routes } from "react-router-dom"
import Nav from './components/Nav'
import Contact from './components/Contact'

const App = () => {
    return (
        <>
          <Routes>
            <Route path='/' element={<Nav/>}/>

            <Route path='/contact' element={<Contact/>}/>

          </Routes>
        </>
    )
}

export default App