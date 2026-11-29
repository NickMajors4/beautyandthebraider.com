import "./hairstyles.css"
import { hairstyle } from "../data/hairstyleData";
import { categories } from "../data/categoryData";
import { Link } from "react-router"
import type { Hair } from "../App";
import type { HairstylePageProps } from "../pages/HairstylePage";
//import mirror_frame from "../assets/mirrorFrame.png"


export function Hairstyles ({ selectedCategory,setSelectedHairStyle }:HairstylePageProps) {
  
  return (
    <>
      {selectedCategory &&
        hairstyle.filter(
          hair => hair.categoryId === selectedCategory.id
        ).map(hair => (
          <div key={hair.id}>
            <h2>{hair.name}</h2>

            <Link to="/booking">
              <button
                onClick={() => setSelectedHairStyle(hair)}
              >
                Book Now!
              </button>
            </Link>
          </div>
        ))
      }
    </>
  );
}
/*<Link to="/booking">
                <button className="book-button" 
                  onClick={ 
                    ()=> setSelectedHairStyle(hair)
                  }
                >Book Now!
                </button>
              </Link>
              */