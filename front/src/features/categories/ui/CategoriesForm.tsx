import type { CategoryCreateType, CategoryType } from "entities/Categories/types/types"
import { useEffect, useState } from "react"
import CategoriesApi from "../../../entities/Categories/api/CategoriesApi"
import type { ErrorType } from "shared/types/types"
import { CategoriesValidation } from "../validation/CategoriesValidation"
import styles from './index.module.css'

function CategoriesForm({ category, setCategories }: { category: CategoryType | null, setCategories: React.Dispatch<React.SetStateAction<[] | CategoryType[]>> }) {
  const [error, setError] = useState<ErrorType>({
    data: false,
    message: '',
    typeError: ''
  })
  const [form, setForm] = useState<CategoryCreateType>({
    name: '',
    description: ''
  })

  useEffect(() => {

    if (category) {
      setForm({
        name: category.name,
        description: category.description
      })

    }
  }, [])

  const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const onSubmitHandler = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const errorToken = CategoriesValidation(form)
    setError(errorToken)
    if (errorToken.data) return;

    if (category) {
      await CategoriesApi.update(form, category.id).then(data => {
        setCategories(prev => prev.map(el => el.id === data.data?.id ? data.data : el))
      })
    } else {
      await CategoriesApi.create(form).then(data => {
        setCategories(prev => {
          if (data.data) {
            return [...prev, data.data]
          } else {
            return prev
          }
        })
      })

      setForm({
        name: '',
        description: ''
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

        {error.data && error.typeError === 'description' && <h3 className='error_text'>{error.message}</h3>}
        <label>Description
          <input type="text" name="description" value={form.description} onChange={onChangeHandler} />
        </label>

        <button type="submit">{category ? 'Update' : 'Create'}</button>
      </form>
    </>

  )
}

export default CategoriesForm
