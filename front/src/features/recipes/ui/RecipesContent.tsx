import RecipesApi from "../../../entities/Recipes/api/RecipesApi"
import type { RecipeType } from "../../../entities/Recipes/types/types"
import RecipesList from "../../../entities/Recipes/ui/RecipesList"
import { useEffect, useState } from "react"
import RecipesForm from "./RecipesForm"

function RecipesContent() {
  const [recipes, setRecipes] = useState<RecipeType[] | []>([])
  
  useEffect(() => {
    RecipesApi.getAll().then(data => {
      if (data.data) {
        setRecipes(data.data)
      }
    })
  }, [])
  
  return (
    <div>
      <RecipesForm recipe={null} setRecipes={setRecipes}/>
      <RecipesList recipes={recipes} setRecipes={setRecipes} />
    </div>
  )
}

export default RecipesContent
