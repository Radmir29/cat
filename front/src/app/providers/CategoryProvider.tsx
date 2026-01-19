// import { useEffect, useState, type JSX } from "react"
// import type { CategoryType } from "entities/Categories/types/types"
// import CategoryContext from "../../app/context/CategoryContext"
// import CategoriesApi from "entities/Categories/api/CategoriesApi"

// export const CategoryProvider = ({ children }: { children: JSX.Element }) => {
//     const [categories, setCategories] = useState<CategoryType[] | []>([])

//     useEffect(() => {
//       CategoriesApi.getAll().then(data => {
//         if (data.data) {
//           setCategories(data.data)
//         }
//       })
//     }, [])

//     const value = {
//       categories,
//       setCategories
//     }

//     return <CategoryContext.Provider value={value}>{children}</CategoryContext.Provider>
// }

