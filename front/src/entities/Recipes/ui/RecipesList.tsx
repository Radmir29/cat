import type { RecipeType } from "../types/types"
import RecipeCard from "./RecipeCard"

import styles from './index.module.css'

function RecipesList({ recipes, setRecipes }: { recipes: RecipeType[], setRecipes: React.Dispatch<React.SetStateAction<RecipeType[] | []>> }) {



  return (
    <div className={styles.list}>
      {recipes.map(recipe => (
        <RecipeCard key={recipe.id} recipe={recipe} setRecipes={setRecipes}/>
      ))}
    </div>
  )
}

export default RecipesList
