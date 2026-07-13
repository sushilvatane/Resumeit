function contributors() {
    const baseUrl = import.meta.env.BASE_URL;

    return (
        <div className="contributors" id="contributors">
            <div className="left">
                <h1>Contributors</h1>
            </div>
            <div className="box1">
                <img src={`${baseUrl}contributor1.png`} alt="Contributor 1" />
                <h3>Sushil Vatane</h3>
                <p>Frontend Developer</p>
            </div>
            <div className="box1">
                <img src={`${baseUrl}contributor1.png`} alt="Contributor 1" />
                <h3>Amruta Mehtre</h3>
                <p>Frontend Developer</p>
            </div>
            <div className="box1">
                <img src={`${baseUrl}contributor1.png`} alt="Contributor 1" />
                <h3>Geeta Kale</h3>
                <p>Frontend Developer</p>
            </div>
        </div>
    );
}
export default contributors;