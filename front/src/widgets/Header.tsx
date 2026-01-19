import { useContext } from "react"
import { Link, useNavigate } from "react-router"
import UserContext from "../app/context/UserContext"


function Header() {

    const { user, logout } = useContext(UserContext)
    const navigate = useNavigate()

    const handleLogout = async (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault()
        await logout()
        navigate('/auth')
    }

    return (
        <nav>
            {
                user ? <>
                    <a href="#" onClick={handleLogout}>LogOut </a>
                    <span> {user.username} </span>
                    <Link to={'/'}>Recipes</Link>
                    <Link to={'/categories'}>Categories</Link>
                    </>
                    :
                    <>
                        <Link to={'/auth'}>Authorization</Link>
                        <Link to={'/reg'}>Registration</Link>
                    </>
            }
        </nav>
    )
}

export default Header

