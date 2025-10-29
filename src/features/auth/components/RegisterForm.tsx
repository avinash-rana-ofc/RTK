import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { loginUser } from '../authAPi';
import { loginSuccess } from '../authSlice';

const RegisterForm = () => {
    const dispatch = useDispatch();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async(e : React.FormEvent) => {
        e.preventDefault();
        setError(null);
        try {
            const response = await loginUser({username, password});
            dispatch(loginSuccess(response));
        } catch (err) {
            console.error(err);
            setError("login failed");
        }
    }

  return (
    <form onSubmit={handleSubmit}>
        <input value={username} onChange={e => setUsername(e.target.value)} required/>
        <input value={password} onChange={e => setPassword(e.target.value)} required/>
        <button type='submit'>Login</button>
        {error && <p>{error}</p>}
    </form>
  )
}

export default RegisterForm
