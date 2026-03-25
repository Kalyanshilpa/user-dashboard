import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [sortField, setSortField] = useState("name");

  const navigate = useNavigate();

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then(res => setUsers(res.data));
  }, []);

  // 🔍 Search
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
  );

  // 🔃 Sorting
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    const valA = sortField === "company" ? a.company.name : a.name;
    const valB = sortField === "company" ? b.company.name : b.name;

    return sortOrder === "asc"
      ? valA.localeCompare(valB)
      : valB.localeCompare(valA);
  });

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 p-6">

      {/* Background Effects */}
      <div className="absolute top-10 left-10 w-40 h-40 bg-blue-300 opacity-20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-60 h-60 bg-purple-300 opacity-20 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-6xl mx-auto bg-white/70 backdrop-blur-lg shadow-xl rounded-3xl p-6">

        <h1 className="text-3xl font-bold mb-6 text-indigo-600">
          User Directory Dashboard
        </h1>

        {/* Search */}
        <input
          type="text"
          placeholder="Search by name or email..."
          className="w-full border p-3 rounded-lg mb-4"
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Sorting */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setSortField("name")}
            className="px-4 py-2 bg-blue-500 text-white rounded"
          >
            Sort Name
          </button>

          <button
            onClick={() => setSortField("company")}
            className="px-4 py-2 bg-purple-500 text-white rounded"
          >
            Sort Company
          </button>

          <button
            onClick={() =>
              setSortOrder(sortOrder === "asc" ? "desc" : "asc")
            }
            className="px-4 py-2 bg-gray-700 text-white rounded"
          >
            Order: {sortOrder}
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border rounded-lg overflow-hidden">
            <thead className="bg-indigo-500 text-white">
              <tr>
                <th className="p-3">Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Company</th>
              </tr>
            </thead>
            <tbody>
              {sortedUsers.map(user => (
                <tr
                  key={user.id}
                  onClick={() => navigate(`/user/${user.id}`)}
                  className="text-center border-b cursor-pointer hover:bg-indigo-50"
                >
                  <td className="p-3 font-semibold">{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>{user.company.name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;