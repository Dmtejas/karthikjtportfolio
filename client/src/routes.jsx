import { useRoutes } from "react-router-dom"
import HomePage from "./pages/HomePage"
import ProjectPage from "./pages/ProjectPage";
import EducationPage from "./pages/EducationPage";
import Certification from "./pages/Certification";
import Contacts from "./pages/Contacts";

const CustomRoutes = () => {
    const routes = useRoutes([
        {
            path: '/',
            element: <HomePage />
        },
        {
            path: '/projects',
            element: <ProjectPage />
        },
        {
            path: '/education',
            element: <EducationPage />
        },
        {
            path: '/certs',
            element: <Certification />
        },
        {
            path: '/contacts',
            element: <Contacts />
        }
    ])

    return routes;
}

export default CustomRoutes;

