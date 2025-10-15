import { useState } from "react";
import Modal from "../components/Modal";
import Button from "../components/Button";
import UserModal from "../pages/usermodal";
import opi from "../assests/OIP.jpeg"

export default function LandingPage({ onUserAdded }) {
  const [isOpen, setIsOpen] = useState(false);
  const handleSave = () => {
    setIsOpen(false);       
    onUserAdded();          
  };

  return (
 <div className="flex flex-col items-center justify-center h-screen gap-6 bg-gray-50">
  <img src={opi} alt="empty" className="w-40 h-40 object-contain"/>
  <h1 className="text-3xl font-extrabold text-gray-800">Create a New User</h1>
  <p className="text-gray-600 text-center max-w-xs">
    Add users and assign countries to get started.
  </p>
  <Button className="bg-blue-200 hover:bg-blue-400 text-lg px-6 py-3 rounded-full shadow-md"     onClick={() => setIsOpen(true)}>
    + New User
  </Button>

         <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <UserModal onClose={() => setIsOpen(false)} onSave={handleSave} />
      </Modal>
    </div>
  );
}
