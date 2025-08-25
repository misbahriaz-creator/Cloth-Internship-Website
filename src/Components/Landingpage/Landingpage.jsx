import React from 'react'
import Head from '../Head/Head'
import Navbar from '../Navbar/Navbar'
import Slider from '../Slider/Slider'
import Slider2 from '../SLider2/Slider2'
import Imagesdiv from '../Imagesdiv/Imagesdiv'
import Card from '../Card/Card'
import Slider3 from '../Slider3/Slider3'
import Abovefooter from '../Abovefooter/Abovefooter'
import Footer from '../Footer/Footer'

export default function Landingpage() {
  return (
    <div>
        <Head/>
        <Navbar/>
        <Slider/>
        <Slider2/>
        <Imagesdiv/>
        <Card/>
        <Slider3/>
        <Abovefooter/>
        <Footer/>
        
    </div>
  )
}
