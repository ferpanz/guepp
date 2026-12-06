import React from 'react'
import Img1 from '../assets/gama/logo.png'
import Img2 from '../assets/gama/foto1.png'
import Img3 from '../assets/gama/foto2.png'

import Carrusel from '../subcomponents/Carrusel'
import CardAlias from '../components/CardAlias'
import BtnRedes from '../components/BtnRedes'
import Descripcion from '../components/Descripcion'
import Footer from '../components/Footer'
import Clientes from '../components/Clientes'

const datos={
  negocio:"GAMA Indumentaria",
  descripcion:"El estilo es una decisión. GAMA es la elección.",
  nombre:"Omar Hipolito Spaccesi",
  alias:"omarspa67",
  cvu:"0000003100039073925121"  
}

const redes={
  instagram:"https://www.instagram.com/gamaindumentaria2025/",
  whatsapp:"https://wa.me/5493571311438",
  ubicacion:"https://maps.app.goo.gl/3c1dLc9NqUGe2hVn6",
  calificar:"https://www.google.com/search?client=firefox-b-d&hs=KL0&sca_esv=cd31abf341a22df9&sxsrf=APpeQnvQEUxHWaoHhrydG2y5lYZKb595Dw:1785194245166&si=APenkKm7iecQ4G6P-TsbSMFKIQtv3EFIqRAFw-i8uEbk55Z-_-AmOpY-pzwLqQx2QC3J3iZFHhWXGAym0ucQzdDQkwqa66Gziy8-DPvxM7MXnDUAeJiTzNUZxlrJ4xbGhzV8cZhFmWq74HZpf9B9Jf6tsqoQUCfdlA%3D%3D&q=GAMA+Indumentaria+Opiniones&sa=X&ved=2ahUKEwi39tnm_vOVAxVyA7kGHcTdDkwQ0bkNegQIOhAH&biw=1525&bih=740&dpr=0.9"
 
}

const colors={
  fondo:"#0D1B2A",
  botones:"#c9a84c",
  cardbody:"#e4c674",
  text:"#c9a84c"
}

const Gama = () => {
  return (
    <div style={{ backgroundColor: colors.fondo, minHeight: '100vh' }}>
      <div className="container-fluid p-5 rounded-3">
        <Carrusel images={[Img1, Img2, Img3]} />    
      </div>
      <Descripcion datos={datos} colors={colors} />
      
      <BtnRedes redes={redes} color={colors.botones} />
      <CardAlias datos={datos} colors={colors} />
      <Footer />
    </div>
  )
}

export default Gama