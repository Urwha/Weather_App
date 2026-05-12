import { useState } from 'react';

interface SearchBarProps {
  onSearch: (city: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (input.trim()) {
      onSearch(input);
      setInput('');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full flex flex-col items-center gap-5"
    >
      {/* Search Input */}
      <div className="w-full max-w-xl">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search for a city..."
          className="
            w-full
            px-6
            py-4
            rounded-full
            bg-white/80
            backdrop-blur-md
            border border-white/50
            shadow-xl
            text-gray-800
            text-lg
            font-medium
            placeholder-gray-500
            focus:outline-none
            focus:ring-4
            focus:ring-blue-300
            transition-all
          "
        />
      </div>

      {/* Search Button */}
      <button
        type="submit"
        className="
          px-10
          py-3
          rounded-full
          bg-blue-500
          hover:bg-blue-600
          active:scale-95
          text-white
          font-semibold
          text-lg
          shadow-lg
          transition-all
          duration-200
        "
      >
        Search
      </button>
    </form>
  );
}