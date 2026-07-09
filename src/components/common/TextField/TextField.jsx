
const TextField = ({type, label}) => {
  return (
    <>
      <label htmlFor={label}>{label}</label>
      <input type={type} name={label} id={label}/>
    </>
  )
}

export default TextField
