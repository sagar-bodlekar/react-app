import { Link } from "react-router-dom"

const Navigation = () => {
    const projectStyle = {
        background: "#e31243",
        display: 'flex',
        padding: '6px 12px',
        borderRadius: '40px'
    }
    return (
        <>
            <div className="bg-black/10 h-auto">
                <nav className="continer mx-auto flex items-center justify-between py-3">

                    <Link to="/">
                        <img style={{ height: 75, paddingLeft: 30, marginTop: 20 }} src="images/Logo.png" alt="logo" />
                    </Link>
                    <ul className="flex items-center">
                        <li><Link to="/">Home</Link></li>
                        <li className="ml-6"><Link to="/about">About</Link></li>
                        <li className="ml-6"><Link to="/project">
                            <div style={projectStyle}>
                                <span className="mt-4.5">
                                    Projects
                                </span>
                                <img className="ml-2" src="/images/projects.png" alt="project-icon" />
                            </div>
                        </Link>
                        </li>
                    </ul>

                </nav>
            </div>
        </>
    )
}

export default Navigation