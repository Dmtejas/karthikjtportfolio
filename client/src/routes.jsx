import { useRoutes } from "react-router-dom"
import HomePage from "./pages/HomePage"
import ProjectPage from "./pages/ProjectPage";

const CustomRoutes = () => {
    const routes = useRoutes([
        {
            path: '/',
            element: <HomePage />
        },
        {
            path: '/projects',
            element: <ProjectPage />
        }
    ])

    return routes;
}

export default CustomRoutes;

