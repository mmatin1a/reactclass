 

const Button = ({text, className}) => {
  return (
    
    <button className= {`px-8 py-3.5 bg-[#243049] cursor-pointer rounded-[15px] text-[#F1F5F9] ${className}`}>{text}</button>
  )
}

export default Button