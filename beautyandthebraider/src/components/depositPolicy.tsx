import './depositPolicy.css'
import instagramLogo from '../assets/iglogo.png'
function DepositPolicy () {
  return (
    <div className='policy-container'>
      <div className='deposits-container'>
        <div className='deposits-header'>
          DEPOSITS
        </div>

        <p className='deposits-info'>
          <span>
            $20 NON-REFUNDABLE DEPOSIT REQUIRED
          </span>
          <span>
            You MUST send the $20 deposit to the cashapp:
            <a href="https://cash.app/$beautyandthebraider"> 
              <span className = 'cash-app-tag'>
                $BEAUTYANDTHEBRAIDER.
              </span>
            </a>
          </span>
          <span>
            Your appointment will not be confirmed UNTIL the deposit is sent.
          </span>
          <span className="deposit-warning">
            * ANY APPOINTMENTS BOOKED WITHOUT A DEPOSIT WILL BE CANCELLED *
          </span>
        </p>
        
      </div>

      <div className="secondary-rules-grid">
        <div className="contact-info-container">
          <div className="contact-info-header">
            CONTACT INFO
          </div>
          <div className="contact-info">
            <div className="ig-tag">
              <img src={instagramLogo} className='ig-logo' />
              <p className='ig-name'>BEAUTYANDTHEBRAIDER</p>
            </div>
            <p className='phone-num'>
              Phone number: 470-317-6925
            </p>
            <p>
              Feel free to text this number with questions and concerns!
            </p>
          </div>
        </div>

        <div className='guests-container'>
          <div className='guests-header'>
            Guests Rules
          </div>
          <p className='guests-info'>
            There is no bringing extra guests under any circumstances!! 
          </p>
        </div>
      </div>
      
    </div>
  )
}

export default DepositPolicy