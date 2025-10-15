export default function MultiSelect({ options, selected, onChange }) {
  const toggle = (val) => {
    if (selected.includes(val)) {
      onChange(selected.filter(x => x !== val));
    } else {
      onChange([...selected, val]);
    }
  };
  return (
   <div className="flex flex-wrap gap-2 border border-gray-300 p-2 rounded-md">
  {options.map(opt => (
    <div
      key={opt}
      onClick={() => toggle(opt)}
      className={`px-3 py-1 rounded-full text-sm cursor-pointer transition ${
        selected.includes(opt)
          ? "bg-blue-200 text-black shadow"
          : "bg-gray-200 text-gray-700 hover:bg-gray-300"
      }`}
    >
      {opt}
    </div>
      ))}
    </div>
  );
}
