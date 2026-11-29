import type { Category } from "../App"
import type { Hair } from "../App"
import { Hairstyles } from "../components/hairstyles";
export type HairstylePageProps = {
  selectedCategory: Category|null;
  setSelectedHairStyle: (hair: Hair) => void;
}

export function HairstylePage ({selectedCategory, setSelectedHairStyle}:HairstylePageProps) {

  return (
    <>
      <Hairstyles 
        selectedCategory={selectedCategory}
        setSelectedHairStyle={setSelectedHairStyle}
      />
    </>
  )
}