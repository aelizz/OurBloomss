import React from 'react'
import './Gallery_content.css'
import img1 from '../../assets/gallery_images/Image-1.png'
import img2 from '../../assets/gallery_images/Image-2.png'
import img3 from '../../assets/gallery_images/Image-3.png'
import img4 from '../../assets/gallery_images/Image-4.png'
import img5 from '../../assets/gallery_images/Image-5.png'
import img6 from '../../assets/gallery_images/Image-6.png'
import img7 from '../../assets/gallery_images/Image-7.png'
import img8 from '../../assets/gallery_images/Image-8.png'
import img9 from '../../assets/gallery_images/Image.png'

function Gallery(){
  return (
    <>
    <div className="gallery-chart">
      <div className="gal_image">
        <p className="caption2">DAWN BLOOM</p>
        <img src={img1} alt="flower img" />
      </div>
      <div className="gal_image">
        <p className="caption2">SOLSTICE STEMS</p>
        <img src={img2} alt="flower img" />
      </div>
      <div className="gal_image">
        <p className="caption2">WHISPER GREENS</p>
        <img src={img3} alt="flower img" />
      </div>
      <div className="gal_image">
        <p className="caption2">CLARITY PETALS</p>
        <img src={img4} alt="flower img" />
      </div>
      <div className="gal_image">
        <p className="caption2">RIVER STONE</p>
        <img src={img5} alt="flower img" />
      </div>
      <div className="gal_image">
        <p className="caption2">MOONLIT MEDOW</p>
        <img src={img6} alt="flower img" />
      </div>
      <div className="gal_image">
        <p className="caption2">EMBER LEAF</p>
        <img src={img7} alt="flower img" />
      </div>
      <div className="gal_image">
        <p className="caption2">SKYLINE BLOOM</p>
        <img src={img8} alt="flower img" />
      </div>
      <div className="gal_image">
        <p className="caption2">STILL WATERS</p>
        <img src={img9} alt="flower img" />
      </div>
    </div>
    </>
  )
}

export default Gallery