

const SkillLogo = ({src, desc}) => {
    return (
        <div className=" flex flex-col justify-center items-center gap-y-3">
            <img className="rounded-xl bg-gray-50 shadow-md border border-gray-100 size-40" src={src} alt="" />
            <h1>{desc}</h1>
        </div>
    )
}

export default SkillLogo;