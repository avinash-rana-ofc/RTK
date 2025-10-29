import { useAppDispatch, useAppSelector } from "../../hooks";
import { loginSuccess, logout } from "./authSlice";

export function useAuth(){
    const auth = useAppSelector((state) => state.auth);
    const dispatch = useAppDispatch();

    function login(userId : string, token : string){
        dispatch(loginSuccess({userId, token}));

    }

    function signout(){
        dispatch(logout());
    }

    return {...auth, login, logout};
}