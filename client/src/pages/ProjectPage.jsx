import Footer from "../components/Footer"
import Header from "../components/Header"

const ProjectPage = () => {
    return (
        <div>
            <div className="pb-20">
                <Header />
            </div>
            <div className="min-h-screen mx-40">
                <div>
                    <p>MY WORK</p>
                    <h1>Projects I've Built</h1>
                    <p>A collection of projects that showcase my skills, problem-solving approach and passion for building solutions</p>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default ProjectPage