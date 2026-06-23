//import React from 'react'
import imagenPaisaje from "../assets/Paisaje.jpg"

const Paisaje = () => {
    return (
        <div className='Paisaje'>
            
            <h2>Este es el componente Paisaje</h2>

            <img src={imagenPaisaje} alt='imagen contacto' width="600"/>

        </div>
    )
}

export default Paisaje