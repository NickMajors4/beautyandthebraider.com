import { useState } from "react"
import "./booking.css"
import "./hairstyles"
import Hairstyles from "./hairstyles";

export type Hair = {
  id: number;
  name: string;
  price: number;
  image: string;
};


function Booking () {
  const [selectedHairstyle, setSelectedHairStyle] = useState<Hair | null>(null);
  return (
    <>
      <Hairstyles setSelectedHairStyle={setSelectedHairStyle} />
    </>
  )
}

export default Booking