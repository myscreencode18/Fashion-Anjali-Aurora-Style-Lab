const AMAForm = () => {
  return (
    <form className="flex flex-col gap-4 max-w-md mx-auto mt-8">
      <label className="text-sm text-[var(--color-primary-text)]">
        Ask me a question:
      </label>
      <input
        type="text"
        placeholder="Type your question..."
        className="p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-cyan)]"
      />
      <button
        type="submit"
        className="bg-[var(--color-accent-cyan)] text-black px-6 py-2 rounded font-semibold hover:bg-opacity-80 transition"
      >
        Submit
      </button>
    </form>
  );
};

export default AMAForm;
