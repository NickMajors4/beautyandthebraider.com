import type { CategoryProps } from "../pages/HomePage";
import { categories } from "../data/categoryData";
import { Link } from "react-router";
export function HairCategories ({setSelectedCategories}:CategoryProps) {
  return (
    <div className="hairstyles-container">
    
      <div className="hairstyles-header">
        HAIRSTYLES
      </div>
      <div className="hairstyle-cards-grid">

        {
          categories.map((category) => (
            <div key={category.id} className="hairstyle-cards">
              <div className="category-name">{category.name}</div>
              <Link to="/hairpage">
                <button className="book-button" 
                  onClick={ 
                    ()=> setSelectedCategories(category)
                  }
                >Book Now!
                </button>
              </Link>
            </div>
          ))
        }
        
      </div>
    </div>
  );
}