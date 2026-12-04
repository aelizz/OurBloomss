import './Section.css'

function Section({number, title, image, className, description}){
    return(
        <>
        <div className="section">
            <p className = "heading1">{number}</p>
            <img src={image} alt={title} className={className} />
            <div>
                <p className="heading1">{title}</p>
                <p className="paragraph1">{description}</p>
            </div>
        </div>
        </>
    )
}

export default Section