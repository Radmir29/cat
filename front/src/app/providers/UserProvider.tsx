import { useState, type JSX } from "react"
import type { UserTypeWithoutId, UserTypeWithoutIdUsername, UserTypeWithoutPassword } from "../../entities/Users/types/UserType"
import UserContext from "../context/UserContext"
import UsersApi from "../../entities/Users/api/usersApi"
import userStore from "../../entities/Users/model/userStore"

export const UserProvider = ({ children }: { children: JSX.Element }) => {
    const [user, setUser] = useState<UserTypeWithoutPassword | null>(() =>userStore.getUserStore())

    const auth = async (user: UserTypeWithoutIdUsername): Promise<boolean> => {
        const { data, message } = await UsersApi.login(user)

        if (message === "success" && data) {
            setUser(data.user)

            userStore.setUserStore(data.user)
            userStore.setAccessToken(data.accessToken)
            userStore.setRefreshToken(data.refreshToken)
            return true
        }
        return false
    }

    const reg = async (user: UserTypeWithoutId): Promise<boolean> => {

        const { data, message } = await UsersApi.registration(user)

        if (message === "success" && data) {
            setUser(data.user)

            userStore.setUserStore(data.user)
            userStore.setAccessToken(data.accessToken)
            userStore.setRefreshToken(data.refreshToken)
            return true
        }
        return false
    }

    const logout = async () => {
        localStorage.removeItem("accessToken")
        localStorage.removeItem("refreshToken")
        localStorage.removeItem("user")
        setUser(null)
    }

    const value = {
        user,
        setUser,
        auth,
        reg,
        logout
    }

    return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}

