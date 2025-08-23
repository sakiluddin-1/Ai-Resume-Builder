import { Link } from "react-router"

const NAvbar = () => {
  return (
    <nav className = "navbar">
        <Link to = "/">
        <p className = "text-2xl font-bold text-gradient">Resume Analyser</p>
        </Link>
        <Link to = "/upload" className = "primary-button w-fit">
        Upload Your Resume
        </Link>
    </nav>
  )
}

export default NAvbar
