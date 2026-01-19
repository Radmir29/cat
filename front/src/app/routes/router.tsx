import { createBrowserRouter } from "react-router";
import Layout from "../layouts/Layout";
import AuthPage from "../../pages/Users/AuthPage";
import RegPage from "../../pages/Users/RegPage";
import NotFoundPage from "../../pages/NotFoundPage/NotFoundPage";
import RecipesPage from "../../pages/Recipes/RecipesPage";
import CategoriesPage from "../../pages/Categories/CategoriesPage";


const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                path: '/',
                element: <RecipesPage />,
            },
            {
                path: '/categories',
                element: <CategoriesPage />,
            },
            {
                path: '/auth',
                element: <AuthPage />
            },
            {
                path: '/reg',
                element: <RegPage />
            },
            {
                path: '*',
                element: <NotFoundPage />
            },
        ]
    }

])

export default router

