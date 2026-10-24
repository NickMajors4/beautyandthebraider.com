import './policy.css'

function Policy () {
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

      
    </div>
  )
}

export default Policy