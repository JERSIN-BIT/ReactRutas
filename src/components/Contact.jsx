//import React from 'react'
import imagenContacto from "../assets/contacto.jpg"

const Contact = () => {
    return (
        <div className='Contact'>
            
            <h2>Este es el componente Contacto</h2>

            <img src={imagenContacto} alt='imagen contacto' width="600"/>

        </div>
    )
}

export default Contact