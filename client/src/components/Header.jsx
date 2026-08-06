import { HiArrowRight } from "react-icons/hi2";
import HeaderButton from "./HeaderButton";
import { useNavigate } from "react-router-dom";
import { FaHamburger } from "react-icons/fa";
import { MdMore } from "react-icons/md";
import { useState } from "react";

const Header = () => {
    const [isOpen, setIsOpen] = useState(false)

    const handleClick = () => {
        setIsOpen(!isOpen)
    }
    const navigate = useNavigate()

    return (
        <div className="z-30 fixed w-full flex min-h-20 rounded-3xl justify-end lg:justify-center gap-x-90 px-10 items-center bg-white">
            <div className="hidden lg:flex gap-x-15 justify-center items-center">
                <HeaderButton title="Home" path="/" />
                <HeaderButton title="Projects" path="/projects" />
                <HeaderButton title="Education" path="/education" />
                <HeaderButton title="Certifications" path="/certs" />
                <button onClick={() => navigate('/contacts')} className="bg-black flex justify-between w-36 items-center px-5 py-2 text-white text-lg rounded-lg ">
                    Contact <HiArrowRight />
                </button>
            </div>
            <div className="flex lg:hidden flex-col items-end">
                <FaHamburger className="text-3xl lg:text-5xl " onClick={handleClick} />
                <div className={`z-30 absolute mt-15 bg-black text-white min-h-screen rounded-md w-60 lg:w-xs ${isOpen ? "translate-x-10" : "translate-x-100"} transform-3d transition-all  flex flex-col gap-y-5 py-5 px-5`}>
                    <HeaderButton title="Home" path="/" />
                    <HeaderButton title="Projects" path="/projects" />
                    <HeaderButton title="Education" path="/education" />
                    <HeaderButton title="Certification" path="/certs" />
                    <HeaderButton title="Contact" path="/contacts" />
                </div>
            </div>
        </div>
    )
}

export default Header;