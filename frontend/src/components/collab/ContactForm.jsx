const ContactForm = () => {
  return (
    <form className="flex flex-col gap-4 max-w-lg mx-auto mt-8">
      <input
        type="text"
        placeholder="Your Name"
        className="p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-cyan)]"
      />
      <input
        type="email"
        placeholder="Your Email"
        className="p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-cyan)]"
      />
      <textarea
        placeholder="Your Message"
        rows={5}
        className="p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-cyan)]"
      ></textarea>
      <button
        type="submit"
        className="bg-[var(--color-accent-cyan)] text-black px-6 py-2 rounded font-semibold hover:bg-opacity-80 transition"
      >
        Send Message
      </button>
    </form>
  );
};

export default ContactForm;
