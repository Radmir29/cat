import CategoriesApi from "../../../entities/Categories/api/CategoriesApi"
import RecipesApi from "../../../entities/Recipes/api/RecipesApi"
import type { RecipeCreateType, RecipeType } from "../../../entities/Recipes/types/types"
import { useEffect, useState } from "react"
import type { CategoryType } from "../../../entities/Categories/types/types"
import { RecipesValidation } from "../validation/RecipesValidation"
import type { ErrorType } from "shared/types/types"
import styles from './index.module.css'

function RecipesForm({ recipe, setRecipes }: { recipe: RecipeType | null, setRecipes: React.Dispatch<React.SetStateAction<[] | RecipeType[]>> }) {
  const [error, setError] = useState<ErrorType>({
    data: false,
    message: '',
    typeError: ''
  })
  const [categories, setCategories] = useState<CategoryType[] | []>([])
  const [form, setForm] = useState<RecipeCreateType>({
    name: '',
    cuisine: '',
    difficulty: 'Easy',
    cookingTime: '',
    categoryId: -1
  })

  useEffect(() => {

    if (recipe) {
      setForm({
        name: recipe.name,
        cuisine: recipe.cuisine,
        difficulty: recipe.difficulty,
        cookingTime: recipe.cookingTime,
        categoryId: recipe.categoryId
      })

    }
  }, [])

  useEffect(() => {
    CategoriesApi.getAll().then(data => {
      if (data.data) {
        setCategories(data.data)
      }
    })
  }, [])

  const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const onSubmitHandler = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const errorToken = RecipesValidation(form)
    setError(errorToken)
    if (errorToken.data) return;

    if (recipe) {
      await RecipesApi.update(form, recipe.id).then(data => {
        setRecipes(prev => prev.map(el => el.id === data.data?.id ? data.data : el))
      })
    } else {
      await RecipesApi.create(form).then(data => {
        setRecipes(prev => {
          if (data.data) {
            setForm({
              name: '',
              cuisine: '',
              difficulty: '',
              cookingTime: '',
              categoryId: 0
            })
            return [...prev, data.data]
          } else {
            return prev
          }
        })
      })
    }
  }

  return (
    <>
      {error.data && error.typeError === 'all' && <><h3 className='error_text'>{error.message}</h3><hr /></>}
      <form onSubmit={onSubmitHandler} className={styles.form}>

        {error.data && error.typeError === 'name' && <h3 className='error_text'>{error.message}</h3>}
        <label>Name
          <input type="text" name="name" value={form.name} onChange={onChangeHandler} />
        </label>

        {error.data && error.typeError === 'cuisine' && <h3 className='error_text'>{error.message}</h3>}
        <label>Cuisine
          <input type="text" name="cuisine" value={form.cuisine} onChange={onChangeHandler} />
        </label>

        {error.data && error.typeError === 'difficulty' && <h3 className='error_text'>{error.message}</h3>}
        <label>Difficulty
          <select name="difficulty" value={form.difficulty} onChange={onChangeHandler}>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </label>

        {error.data && error.typeError === 'cookingTime' && <h3 className='error_text'>{error.message}</h3>}
        <label>CookingTime
          <input type="text" name="cookingTime" value={form.cookingTime} onChange={onChangeHandler} />
        </label>

        {error.data && error.typeError === 'categoryId' && <h3 className='error_text'>{error.message}</h3>}
        <label>Category

          <select name="categoryId" value={form.categoryId} onChange={onChangeHandler}>
            <option value="-1" disabled>Выберете Категорию: </option>
            {categories.map(category => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </select>

        </label>

        <button type="submit">{recipe ? 'Update' : 'Create'}</button>
      </form>
    </>
  )
}

export default RecipesForm
