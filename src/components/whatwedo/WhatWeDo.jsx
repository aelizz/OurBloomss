import Section from '../../components/section/Section'
import Image1 from '../../assets/sections/Image1.png'
import Image2 from '../../assets/sections/Image2.png'
import Image3 from '../../assets/sections/Image3.png'
import styles from './WhatWeDo.module.css'

function WhatWeDo() {
    return (
        <>
        <div>
            <Section number="1" title="FLORAL INSTALLATIONS" image={Image1}  className={styles.Image1} description="Living art for homes, businesses, and events."/>
            <Section number="2" title="NATIVE PLANT ARRANGEMENTS" image={Image2}  className={styles.Image2} description="Whether it’s a private retreat or a public space, we craft floral experiences that bloom beyond expectations."/>
            <Section number="3" title="CUSTOM FLORAL CONCEPTS" image={Image3} className={styles.Image3} description="Your vision, our blooms. We build arrangements that are both personal and exquisitely simple. Whether it’s a private retreat or a public space, we craft floral experiences that bloom beyond expectations."/>
        </div>
        </>
    )
}
export default WhatWeDo