import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { Mail, Phone, Globe, Building, MapPin } from "lucide-react";

const UserDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => setUser(res.data));
  }, [id]);

  if (!user) return <p className="text-center mt-10 text-lg">Loading...</p>;

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-indigo-100 via-blue-50 to-purple-100 p-6">

      {/* Background Effects */}
      <div className="absolute top-10 left-10 w-40 h-40 bg-blue-300 opacity-20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-60 h-60 bg-purple-300 opacity-20 rounded-full blur-3xl"></div>

      <div className="relative z-10 flex justify-center items-center">

        <div className="bg-white shadow-2xl rounded-3xl w-full max-w-3xl overflow-hidden">

          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white">
            <h2 className="text-3xl font-bold">{user.name}</h2>
            <p>@{user.username}</p>
          </div>

          {/* Content */}
          <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">

            <div className="flex items-center gap-3">
              <Mail className="text-blue-500" />
              <p><strong>Email:</strong> {user.email}</p>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="text-green-500" />
              <p><strong>Phone:</strong> {user.phone}</p>
            </div>

            <div className="flex items-center gap-3">
              <Globe className="text-purple-500" />
              <p><strong>Website:</strong> {user.website}</p>
            </div>

            <div className="flex items-center gap-3">
              <Building className="text-orange-500" />
              <p><strong>Company:</strong> {user.company.name}</p>
            </div>

            <div className="flex items-center gap-3 md:col-span-2">
              <MapPin className="text-red-500" />
              <p>
                <strong>Address:</strong> {user.address.street}, {user.address.city}
              </p>
            </div>

          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-8 py-4 text-sm text-gray-500">
            {user.company.catchPhrase}
          </div>

          {/* Back Button */}
          <div className="p-6 text-center">
            <button
              onClick={() => navigate("/")}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              Back to Dashboard
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

export default UserDetails;