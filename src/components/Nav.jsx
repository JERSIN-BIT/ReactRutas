//import React from 'react';
import { useNavigate } from "react-router-dom"


function Nav () {

   const navigate=useNavigate()

   const irContact= () =>{

      navigate ('/contact')

   }

   const irPaisaje= () =>{

      navigate ('/paisaje')

   }

   const irPlaya= () =>{

      navigate ('/playa')

   }

   return (
        <div className='nav'>

            <h2>Menú Principal</h2>
            <button onClick={irContact}>Ir a Contacto</button>

            <button onClick={irPaisaje}>Ir a Paisaje</button>

            <button onClick={irPlaya}>Ir a Playa</button>

            
        </div>
        
    )

}

export default Nav