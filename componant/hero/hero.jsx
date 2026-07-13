function Hero({ onCreateResume }) {
    const baseUrl = import.meta.env.BASE_URL;

    return (
        <div className="hero" id="home">
            <div className="left">
                <div className="hero-content">
                    <h1>Build Your <span className="ats">ATS</span> Friendly Resume</h1>
                    <p>Craft a professional resume that stands out to employers.</p>
                    <button type="button" className="startbtn" onClick={onCreateResume}>Create Resume →</button>
                </div>
            </div>
            <div className="right">
                <img src={`${baseUrl}myimg.jpeg`} alt="Resume Illustration" />
            </div>
        </div>
    )
}
export default Hero