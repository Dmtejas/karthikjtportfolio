const FormInput = ({handleChange, name, value, placeholder}) => {
    return (
        <div>
            <input onChange={handleChange} name={name} value={value} className="border border-gray-200 shadow-sm w-full py-4 px-4 rounded-xl text-xl" type="text" placeholder={placeholder} />
        </div>
    )
}

export default FormInput;