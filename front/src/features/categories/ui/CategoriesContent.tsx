
import CategoriesApi from "../../../entities/Categories/api/CategoriesApi"
import type { CategoryType } from "../../../entities/Categories/types/types"
import CategoriesList from "../../../entities/Categories/ui/CategoriesList"
import { useEffect, useState } from "react"
import CategoriesForm from "./CategoriesForm"

function CategoriesContent() {
  const [categories, setCategories] = useState<CategoryType[] | []>([])
  
  useEffect(() => {
    CategoriesApi.getAll().then(data => {
      if (data.data) {
        setCategories(data.data)
      }
    })
  }, [])
  
  return (
    <div>
      <CategoriesForm category={null} setCategories={setCategories}/>
      <CategoriesList categories={categories} setCategories={setCategories} />
    </div>
  )
}

export default CategoriesContent
