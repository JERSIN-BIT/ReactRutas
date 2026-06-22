//import React from 'react';
import { useNavigate } from "react-router-dom"


function Nav () {

   const navigate=useNavigate()

   const irContact= () =>{

      navigate ('/contact')

   }

   return (
        <div className='nav'>

            <h2> Este es el componente Nav</h2>

            <button onClick={irContact}>Ir a Contacto</button>
        </div>
    )

}

export default Nav