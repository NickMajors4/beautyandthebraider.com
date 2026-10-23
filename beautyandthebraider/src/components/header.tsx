import './header.css'

import rose3 from '../assets/rose3.png'
function Header () {
  return (
    <div className='header-container'>
      <h1 className='header-name'>
        <span>Beauty</span>
        <span>And The</span>
        <span>Braider</span>
      </h1>
      <img src={rose3} />
    </div>
  )
}
export default Header