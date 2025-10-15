import { useState } from "react";
import Input from "../components/Input";
import MultiSelect from "../components/MultiSelect";
import Button from "../components/Button";
import { addUser, updateUser } from "../api/Mockapi"

const countryOptions = ["USA","UK","India","Canada"];

export default function UserModal({ onClose, onSave, user }) {
  const [name, setName] = useState(user?.name || "");
  const [code, setCode] = useState(user?.code || "");
  const [countries, setCountries] = useState(user?.countries || []);
  const [error, setError] = useState("");

  const handleSave = async () => {
    if (!name) return setError("User name is required");
    if (countries.length === 0) return setError("Select at least one country");

    try {
      if (user) await updateUser(user.id, { name, code, countries });
      else await addUser({ name, code, countries });
      onSave();
    } catch(e) {
      setError("Error saving user");
    }
  };

  return (
    <div className="flex flex-col gap-3">
      {error && <p className="text-red-500">{error}</p>}
      <Input placeholder="User Name" value={name} onChange={e => setName(e.target.value)} />
      <Input placeholder="User Code (optional)" value={code} onChange={e => setCode(e.target.value)} />
      <MultiSelect options={countryOptions} selected={countries} onChange={setCountries} />
      <div className="flex justify-end gap-2 mt-2">
        <Button onClick={onClose} className="bg-red-100 hover:bg-red-200">Cancel</Button>
        <Button onClick={handleSave} className="bg-green-100 hover:bg-green-200">Save</Button>
      </div>
    </div>
  );
}
