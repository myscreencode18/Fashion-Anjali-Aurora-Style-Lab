const NewsletterForm = () => {
  return (
    <form className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto mt-8">
      <input
        type="email"
        placeholder="Your email address"
        className="flex-1 p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-cyan)]"
      />
      <button
        type="submit"
        className="bg-[var(--color-accent-cyan)] text-black px-6 py-2 rounded font-semibold hover:bg-opacity-80 transition"
      >
        Subscribe
      </button>
    </form>
  );
};

export default NewsletterForm;
