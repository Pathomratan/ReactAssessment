import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    navigate('/');
  };  

  return (
    <nav className="flex justify-end items-center px-10 py-5 bg-[#e0e0e0] border-b-2 border-black">
      <Link
        to="/home"
        className="mx-5 no-underline text-black font-bold text-xl hover:text-gray-700"
      >
        Home
      </Link>
      <Link
        to="/owner"
        className="mx-5 no-underline text-black font-bold text-xl hover:text-gray-700"
      >
        Owner
      </Link>
      <button
        onClick={handleLogout}
        className="ml-5 px-4 py-1 cursor-pointer bg-red-500 text-white border-none rounded font-bold hover:bg-red-600 transition-colors"
      >
        Logout
      </button>
    </nav>
  );
};

export default Navbar;