import { BookingPage } from "./pages/BookingPage";
import { HomePage } from "./pages/HomePage"
import {Routes, Route} from 'react-router';
import { useState } from "react";


export type Hair = {
  id: number,
  name: string,
  categoryId: number,
  image?: string
};

export type Category = {
  id: number,
  name: string,
  image?: string
};


function App () {
  const [selectedHairStyle, setSelectedHairStyle] = useState<Hair | null>(null);
  const [selectedCategory, setSelectedCategories] = useState<Hair |null>(null);
  return(
    <Routes>
      <Route index element={<HomePage setSelectedHairStyle={setSelectedHairStyle}/>} />
      <Route path="booking" element={<BookingPage selectedHairStyle={selectedHairStyle}/>} />
    </Routes>
  )
}

export default App