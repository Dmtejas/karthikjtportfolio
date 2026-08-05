import HeaderButton from "./HeaderButton";

const Header = () => {

    return (
        <div className="fixed w-full flex min-h-20 rounded-3xl justify-center gap-x-90 px-10 items-center bg-white">
            <div className="flex gap-x-15 justify-center items-center">
                <HeaderButton title="Home" />
                <HeaderButton title="Projects" />
                <HeaderButton title="Education" />
                <HeaderButton title="Certifications" />
                <button className="bg-black px-5 py-2 text-white text-lg rounded-lg ">
                    Contact
                </button>
            </div>
        </div>
    )
}

export default Header;