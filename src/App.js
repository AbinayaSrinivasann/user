import { useState, useEffect } from "react";
import LandingPage from "../src/pages/Landingpage";
import UserListPage from "../src/pages/Userlistpage";
import { getUsers } from "../src/api/Mockapi";

function App() {
  const [hasUsers, setHasUsers] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const fetchUsers = async () => {
    const res = await getUsers();
    setHasUsers(res.data.length > 0);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="flex h-screen bg-gray-100 text-gray-800 font-sans">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-56" : "w-20"
        } bg-white shadow-md flex flex-col border-r transition-all duration-300`}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <button
            className="text-gray-600 hover:text-gray-900 text-xl"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            title="Toggle Menu"
          >
            ☰
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-2">
          {[
            { icon: "📋", label: "Menu" },
            { icon: "🏠", label: "Properties" },
           
            { icon: "⚙️", label: "Settings" },
            { icon: "💳", label: "Cards" },
            { icon: "👤", label: "Profile" },
            { icon: "👥", label: "Users" },
          ].map((item) => (
            <a
              key={item.label}
              href="#"
              className="flex items-center gap-3 p-2 text-gray-700 hover:bg-blue-100 rounded-md transition-colors"
            >
              <span className="text-lg">{item.icon}</span>
              {sidebarOpen && <span>{item.label}</span>}
            </a>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex justify-between items-center bg-white shadow-sm p-4">
          <h2 className="text-lg font-semibold text-gray-700">
            Users & Profile
          </h2>
          <div className="flex items-center gap-2 font-medium text-gray-800">
            <span>User</span>
          </div>
        </header>

        {/* Main Body */}
        <main className="flex-1 p-6 overflow-auto bg-gray-50">
          {hasUsers ? (
            <UserListPage onUserAdded={fetchUsers} />
          ) : (
            <LandingPage onUserAdded={fetchUsers} />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
