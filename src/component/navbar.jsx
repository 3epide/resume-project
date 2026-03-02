function Navbar() {

    

    const scrollToSection = (id) => {
        document.getElementById(id).scrollIntoView({
            behavior: "smooth"
        });
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow fixed-top">
            <div className="container">
                <span
                    className="navbar-brand fw-bold"
                    style={{ cursor: "pointer" }}
                    onClick={() => scrollToSection("home")}
                >
                    Sepideh
                </span>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto gap-2">

                        <li className="nav-item">
                            <span className="nav-link"
                                style={{ cursor: "pointer" }}
                                onClick={() => scrollToSection("home")}>
                                Home
                            </span>
                        </li>

                        <li className="nav-item">
                            <span className="nav-link"
                                style={{ cursor: "pointer" }}
                                onClick={() => scrollToSection("about")}>
                                About
                            </span>
                        </li>

                        <li className="nav-item">
                            <span className="nav-link"
                                style={{ cursor: "pointer" }}
                                onClick={() => scrollToSection("skills")}>
                                Skills
                            </span>
                        </li>

                        <li className="nav-item">
                            <span className="nav-link"
                                style={{ cursor: "pointer" }}
                                onClick={() => scrollToSection("projects")}>
                                Projects
                            </span>
                        </li>

                        <li className="nav-item">
                            <span className="nav-link"
                                style={{ cursor: "pointer" }}
                                onClick={() => scrollToSection("contact")}>
                                Contact
                            </span>
                        </li>

                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
