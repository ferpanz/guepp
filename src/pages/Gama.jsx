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
  descripcion:"Ropa exclusiva para el caballero que se quiera ver bonito.",
  nombre:"Omar Spaccesi",
  alias:"despuesvemos",
  cvu:"0000003100089540732550"  
}

const redes={
  instagram:"https://www.instagram.com/gamaindumentaria2025/",
  whatsapp:"https://wa.me/5493571311438",
  ubicacion:"https://maps.app.goo.gl/pmBHk2nAepsDEnxm6",
  calificar:"https://g.page/r/Cel3E5iW3sFKEAI/review"
 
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