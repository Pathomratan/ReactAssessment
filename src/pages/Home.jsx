import { useState, useEffect, useCallback } from 'react';

const UserSection = ({ data }) => (
  <div className="mt-5">
    <table className="w-4/5 mx-auto border-collapse bg-white">
      <thead>
        <tr>
          <th className="border border-[#ccc] p-2.5 bg-gray-100 text-left">Name</th>
          <th className="border border-[#ccc] p-2.5 bg-gray-100 text-left">Last Name</th>
          <th className="border border-[#ccc] p-2.5 bg-gray-100 text-left">Position</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <tr key={item.id}>
            <td className="border border-[#ccc] p-2.5">{item.name}</td>
            <td className="border border-[#ccc] p-2.5">{item.lastName || item.lastname}</td>
            <td className="border border-[#ccc] p-2.5">{item.position}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const AdminSection = ({ data, onAdd, onDelete }) => {
  const [formData, setFormData] = useState({ name: '', lastName: '', position: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.lastName && formData.position) {
      onAdd(formData);
      setFormData({ name: '', lastName: '', position: '' });
    }
  };

  return (
    <div className="mt-5">
      <div className="w-[85%] mx-auto text-left">
        <h3 className="mb-2.5 font-bold">Create User Here</h3>
        <form onSubmit={handleSubmit} className="flex gap-3.75 items-center mb-10">
          <input 
            placeholder="Name" 
            className="p-2.5 rounded border border-[#ccc] flex-1 focus:outline-none focus:ring-2 focus:ring-indigo-500" 
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <input 
            placeholder="Last Name" 
            className="p-2.5 rounded border border-[#ccc] flex-1 focus:outline-none focus:ring-2 focus:ring-indigo-500" 
            value={formData.lastName}
            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
          />
          <input 
            placeholder="Position" 
            className="p-2.5 rounded border border-[#ccc] flex-1 focus:outline-none focus:ring-2 focus:ring-indigo-500" 
            value={formData.position}
            onChange={(e) => setFormData({ ...formData, position: e.target.value })}
          />
          <button 
            type="submit" 
            className="px-7.5 py-2.5 bg-[#5c6bc0] text-white border-none rounded-md cursor-pointer font-bold hover:bg-[#4a55a2] transition-colors"
          >
            Save
          </button>
        </form>
      </div>

      <table className="w-[85%] mx-auto border-collapse bg-white">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="border border-[#ccc] p-2.5">Name</th>
            <th className="border border-[#ccc] p-2.5">Last Name</th>
            <th className="border border-[#ccc] p-2.5">Position</th>
            <th className="border border-[#ccc] p-2.5 text-center">Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td className="border border-[#ccc] p-2.5">{item.name}</td>
              <td className="border border-[#ccc] p-2.5">{item.lastName || item.lastname}</td>
              <td className="border border-[#ccc] p-2.5">{item.position}</td>
              <td className="border border-[#ccc] p-2.5 text-center">
                <button 
                  onClick={() => onDelete(item.id)}
                  className="bg-none border-none text-[#d32f2f] cursor-pointer font-bold hover:text-red-700 transition-colors"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const Home = () => {
  const [sector, setSector] = useState(""); 
  const [employees, setEmployees] = useState([]);
  const API_URL = "https://67eca027aa794fb3222e43e2.mockapi.io/members";

  const fetchEmployees = useCallback(async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setEmployees(data);
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  }, []);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const addEmployee = async (newEmployee) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newEmployee)
      });
      if (response.ok) {
        fetchEmployees();
      }
    } catch (error) {
      console.error("Error adding employee:", error);
    }
  };

  const deleteEmployee = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        fetchEmployees();
      }
    } catch (error) {
      console.error("Error deleting employee:", error);
    }
  };

  const renderTitle = () => {
    if (sector === "user") return "Home - User Section";
    if (sector === "admin") return "Home - Admin Section";
    return "React - Assessment";
  };

  return (
    <div className="bg-[#e0e0e0] min-h-screen pb-12.5">
      <div className="text-center pt-12.5">
        <h1 className="m-0 text-4xl font-bold text-blue-500">Generation Thailand</h1>
        <h1 className="mt-2.5 text-4xl font-bold">{renderTitle()}</h1>
        
        <div className="mt-10 flex justify-center gap-20">
          <button 
            className="px-10 py-2.5 text-base font-bold cursor-pointer bg-white border-none rounded shadow-md hover:bg-gray-100 transition-colors"
            onClick={() => setSector("user")}
          >
            User Section
          </button>
          <button 
            className="px-10 py-2.5 text-base font-bold cursor-pointer bg-white border-none rounded shadow-md hover:bg-gray-100 transition-colors"
            onClick={() => setSector("admin")}
          >
            Admin Section
          </button>
        </div>

        {sector === "user" && <UserSection data={employees} />}
        {sector === "admin" && <AdminSection data={employees} onAdd={addEmployee} onDelete={deleteEmployee} />}
      </div>
    </div>
  );
};

export default Home;