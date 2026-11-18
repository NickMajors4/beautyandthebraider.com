import { BookingPolicy } from "../components/bookingPolicy"
import { DepositPolicy } from "../components/depositPolicy"
import { Header } from "../components/header"
import type { Hair } from "../App"
import { Hairstyles } from "../components/hairstyles"

export type HairstylesProps = {
  setSelectedHairStyle: (hair: Hair) => void;
};

export function HomePage ({setSelectedHairStyle}: HairstylesProps) {
  return(
    <>
      <title>BeautyAndTheBraider</title>
      <Header />
      <DepositPolicy />
      <BookingPolicy />
      <Hairstyles setSelectedHairStyle={setSelectedHairStyle}/>
    </>
  )
}

