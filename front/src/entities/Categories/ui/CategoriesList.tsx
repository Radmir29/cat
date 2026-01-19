
import type { CategoryType } from '../types/types'
import CategoryCard from './CategoryCard'
import styles from './index.module.css'

function CategoriesList({ categories, setCategories }: { categories: CategoryType[], setCategories: React.Dispatch<React.SetStateAction<CategoryType[] | []>> }) {



  return (
    <div className={styles.list}>
      {categories.map(category => (
        <CategoryCard key={category.id} category={category} setCategories={setCategories}/>
      ))}
    </div>
  )
}

export default CategoriesList
