import { useState } from "react"
import styles from './index.module.css'
import CategoriesApi from "../api/CategoriesApi"
import type { CategoryType } from "../types/types"
import CategoriesForm from "../../../features/categories/ui/CategoriesForm"

function CategoryCard({ category, setCategories }: { category: CategoryType, setCategories: React.Dispatch<React.SetStateAction<[] | CategoryType[]>> }) {
  const [isShowForm, setIsShowForm] = useState<boolean>(false)

  const deleteHandler = async () => {
    if (!confirm('You are sure?')) return;

    const res = await CategoriesApi.delete(category.id)

    if (res.data) {
      setCategories(prev => prev.filter(el => el.id !== category.id))
    } else {
      alert('Произошла ошибка или категория где-то используется')
    }
  }

  return (
    <div className={styles.card}>
      <h2>{category.name}</h2>
      <p>Кухня: {category.description}</p>

      <button onClick={deleteHandler}>Delete</button>
      <button onClick={() => setIsShowForm(prev => !prev)}>Update</button>

      {isShowForm && <CategoriesForm category={category} setCategories={setCategories} />}
    </div>
  )
}

export default CategoryCard
