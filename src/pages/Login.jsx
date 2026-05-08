import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [username, setUsername] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username) {
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('username', username);
      navigate('/home');
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-[#e0e0e0]">
      <div className="bg-white p-10 rounded-lg shadow-[0_4px_12px_rgba(0,0,0,0.1)] w-full max-w-87.5 text-center border border-[#ccc]">
        <h1 className="mb-7.5 text-black text-3xl font-bold">Login</h1>
        <form onSubmit={handleLogin}>
          <div className="mb-5">
            <input 
              type="text" 
              placeholder="Username" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-3 rounded border border-[#ccc] text-base focus:outline-none focus:ring-2 focus:ring-[#5c6bc0]"
            />
          </div>
          <button 
            type="submit" 
            className="w-full p-3 bg-[#5c6bc0] text-white rounded-md cursor-pointer text-base font-bold hover:bg-[#4a55a2] transition-colors"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;