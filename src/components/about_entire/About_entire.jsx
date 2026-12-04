import React from 'react'
import './About_entire.css'
import img1 from '../../assets/author/Image-1.png'
import img01 from '../../assets/3-up/Image 01.png'
import img02 from '../../assets/3-up/Image 02.png'
import img03 from '../../assets/3-up/Image 03.png'
import img00 from '../../assets/break/Image breaker-1.png'
import '../../components/button/Button.module.css'
import Button from '../../components/button/Button'
import img000 from '../../assets/section_img/Image.png'

function Author_info() {
  return (
    <div className="page_set">
      <div className="auth_img">
        <img src={img1} alt="author flower" className="author-flower" />
        <div>
          <h1 className="caption2">LILY SMITH</h1>
          <p className="heading4">Owner</p>
        </div>
      </div>
      <h2 className="heading2">Our Blooms was founded in honor of Lily Smith’s loving aunts, Teresa and Beth.</h2>
      <section className="three-up">
        <img src={img01} alt="author flower" className="3-up" />
        <img src={img02} alt="author flower" className="3-up" />
        <img src={img03} alt="author flower" className="3-up" />
      </section>

      <p className="paragraph2">
        Lily’s journey with flowers began in the heart of Oregon, amidst the flourishing fields of her aunts' flower farm. It was there, surrounded by the abundance of nature, that she discovered her passion for floral design. From learning the names of each bloom to understanding the delicate balance of a bouquet, she absorbed the artistry of flowers like the rich Oregon soil.
        <br/><br/>
        Bloom & Co. is the expression of that lifelong passion, a place where her love for flowers translates into beautifully curated arrangements that bring joy and elegance to your spaces.</p>

        <img src={img00} alt="author flower" className="breaker"/>

        <p className="paragraph2">
        From humble beginnings, Bloom&Co has grown into a beloved local destination, known for its artistic arrangements, personal service, and commitment to quality.
        <br/><br/>
        Discover how we can add a touch of natural beauty to your next event.</p>

        <Button title="• BOOK A CONSULTATION"/>

        <img src={img000} alt="author flower" className="footer_img"/>

    </div>

  )
}

export default Author_info