function Hero({ onCreateResume }) {
    return (
        <div className="hero" id="home">
            <div className="left">
                <div className="hero-content">
                    <h1>Build Your <span className="ats">ATS</span> Friendly Resume</h1>
                    <p>Craft a professional resume that stands out to employers.</p>
                    <button className="startbtn" onClick={ onCreateResume }>Create Resume →</button>
                </div>
            </div>
            <div className="right">
                <img src="myimg.jpeg" alt="Resume Illustration" />
            </div>
        </div>
    )
}
export default Hero