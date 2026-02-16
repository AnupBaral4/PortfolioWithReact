import './Jupiter.css'

const Jupiter = ({ show }) => {
  return (
    <>
      <div className={`jupiter jupiter-body ${show ? 'show' : ''}`}>
        {/* Jupiter will be styled with CSS gradients */}
      </div>
      <div className={`jupiter jupiter-moon ${show ? 'show' : ''}`}>
        {/* Small moon */}
      </div>
    </>
  )
}

export default Jupiter
