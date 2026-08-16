import { useLocation, useNavigate } from 'react-router-dom'

const HeaderButton = ({title, path}) => {

    const navigate = useNavigate();
    const location = useLocation()
    // console.log(location);
    
    return (
        <div>
            <button onClick={ () => navigate(path)} className={`text-xl text-start cursor-pointer w-full ${location.pathname === path ? "bg-white text-black lg:border-2 lg:border-t-0 lg:border-r-0 lg:border-l-0 lg:rounded-none px-5 py-2 rounded-xl lg:shadow-none shadow-2xl" : "px-5 py-2 rounded-xl"}`}>
                {title}
            </button>
        </div>
    )
}

export default HeaderButton 