import {
  useState,
  useContext,
} from 'react';

import { useNavigate } from 'react-router-dom';

import { loginUser } from '../services/authService';

import { AuthContext } from '../context/AuthContext';

function Login() {
  const navigate = useNavigate();

  const { login } =
    useContext(AuthContext);

  const [email, setEmail] =
    useState('');

  const [password, setPassword] =
    useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data =
        await loginUser({
          email,
          password,
        });

      login(data);

      navigate('/');
    } catch (error) {
      alert('Login Failed');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20">

      <h1 className="text-3xl font-bold mb-6">
        Login
      </h1>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4"
      >

        <input
          type="email"
          placeholder="Email"
          className="border p-3 rounded"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-3 rounded"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          className="bg-pink-500 text-white p-3 rounded"
        >
          Login
        </button>

      </form>
    </div>
  );
}

export default Login;