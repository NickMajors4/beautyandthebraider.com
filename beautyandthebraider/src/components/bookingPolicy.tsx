import './bookingPolicy.css'
function BookingPolicy () {
  return (
    <div className='booking-policy-container'>
      
      <div className = 'booking-header'>
        BOOKING POLICIES
      </div>
     
      <div className = 'upper-booking-grid'>
        <div className='payment-container'>
          <div className='payment-header'>
            PAYMENT
          </div>
          <div className='payment-info'>
            <p>
              The deposit does go towards your service <br />
              <span className='remaining-balance'>
                Your remaining balance must be paid in <span className='cash'>CASH ONLY!!</span>
              </span>
            </p>
          </div>
        </div>

        <div className='late-policy-container'>
          <div className='late-header'>
            LATE POLICY
          </div>
          <div className='late-info'>
            There is a 10 minute grace period. After 10 minutes, you are required to pay a 10 dollar late fee. <br /> 
            After 20 minutes you will need to reschedule.
          </div>
        </div>

        <div className='reschedule-policy-container'>
          <div className='reschedule-header'>
            RESCHEDULE
          </div>
          <div className='reschedule-info'>
            If a reschedule is needed, please reschedule 48 hours in advance.
          </div>
        </div>
        <div className='when-booking-container'>
          <div className='when-booking-header'>
            WHEN BOOKING
          </div>
          <div className='when-booking-info'>
            When booking, please make sure to select all add ons before completion.
          </div>
        </div>
      </div>
      
      <div className='lower-booking-grid'>
        <div className='prep-container'>
          <div className='prep-header'>
            HOW TO PREPARE FOR YOUR APPOINTMENT
          </div>
          <div className='prep-info'>
            Your hair must be washed, fully blow dried, and free of oils/products
          </div>
        </div>

        <div className='additional-info-container'>
          <div className='additional-header'>
            ADDITIONAL INFO
          </div>
          <div className='additional-info'>
            <p>
              Hair is provided in Colors: 1, 1b, 2, 4 and 30 <br />
              Humain hair is used for all BOHO styles <br />
              <span className='hair-colors'>
                If you would like any colors outside of the ones listed, you must bring it. <br />
                There will be no price difference!!
              </span>
            </p>
          </div>
        </div>
        
      </div>
    </div>
  )
}

export default BookingPolicy