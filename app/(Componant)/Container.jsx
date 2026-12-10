
const Container = ({children,className}) => {
  return (
    <div className={`w-full mx-auto max-w-[1320px] ${className}`}>
        {children}
    </div>
  )
}

export default Container
