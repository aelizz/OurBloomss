import React from 'react'
import './Services.css'
import img1 from '../../assets/services_image/Image1.png'
import img2 from '../../assets/services_image/Image2.png'
import img3 from '../../assets/services_image/Image3.png'

function Services(){
  return (
    <div className="services_sections">
      <div className="otherDiv">
        <div className="ser_image">
        <h1 className="heading1">FLORAL INSTALLATIONS</h1>
        <p className="paragraph1">We create clean, contemporary designs that elevate any environment, from intimate gatherings to grand events.</p>
    </div>
    <img src={img1} alt="flower service" className="ser-img"/>
      </div>
    <hr></hr>
    <div className="otherDiv">
      <div className="ser_image">
        <h1 className="heading1">NATIVE PLANT ARRANGEMENTS</h1>
        <p className="paragraph1">Our selection of locally sourced flora brings natural resilience and effortless elegance to your home.</p>
    </div>
    <img src={img2} alt="flower service" className="ser-img" />
    </div>
    
    <hr></hr>
    <div className="otherDiv">
      <div className="ser_image">
        <h1 className="heading1">CUSTOM FLORAL CONCEPTS</h1>
        <p className="paragraph1">Your vision, our blooms. We build arrangements that are both personal and exquisitely simple.</p>
    </div>
    <img src={img3} alt="flower service" className="ser-img"/>
    </div>
    </div>
  )
}

export default Services