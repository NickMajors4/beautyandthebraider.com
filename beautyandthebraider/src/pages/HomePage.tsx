import BookingPolicy from "../components/bookingPolicy"
import DepositPolicy from "../components/depositPolicy"
import Header from "../components/header"
import Booking from "../components/booking"

function HomePage () {
  return(
    <>
      <Header />
      <DepositPolicy />
      <BookingPolicy />
      <Booking />
    </>
  )
}

export default HomePage