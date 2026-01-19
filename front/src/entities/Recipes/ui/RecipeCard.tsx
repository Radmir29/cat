import { useState } from "react"
import RecipesApi from "../api/RecipesApi"
import type { RecipeType } from "../types/types"

import styles from './index.module.css'
import RecipesForm from "../../../features/recipes/ui/RecipesForm"

function RecipeCard({ recipe, setRecipes }: { recipe: RecipeType, setRecipes: React.Dispatch<React.SetStateAction<[] | RecipeType[]>> }) {
  const [isShowForm, setIsShowForm] = useState<boolean>(false)

  const deleteHandler = async () => {
    if (!confirm('You are sure?')) return;

    const res = await RecipesApi.delete(recipe.id)

    if (res.data) {
      setRecipes(prev => prev.filter(el => el.id !== recipe.id))
    } else {
      alert('Произошла ошибка')
    }
  }

  return (
    <div className={styles.card}>
      <h2>{recipe.name}</h2>
      <p>Кухня: {recipe.cuisine}</p>
      <p>Сложность: {recipe.difficulty}</p>
      <p>Время готовки: {recipe.cookingTime}</p>
      <p>Категория: {recipe.category.name}</p>

      <button onClick={deleteHandler}>Delete</button>
      <button onClick={() => setIsShowForm(prev => !prev)}>Update</button>

      {isShowForm && <RecipesForm recipe={recipe} setRecipes={setRecipes}/>}
    </div>
  )
}

export default RecipeCard
