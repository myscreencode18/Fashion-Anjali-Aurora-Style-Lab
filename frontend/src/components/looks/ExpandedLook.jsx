import { motion } from "framer-motion";
import Hotspot from "./Hotspot";

const ExpandedLook = ({ look, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md overflow-y-auto"
    >
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12">

        {/* IMAGE + HOTSPOTS */}
        <div className="relative">
          <img
            src={look.image}
            alt={look.title}
            className="w-full object-cover"
          />

          {look.items.map((item) => (
            <Hotspot key={item.id} item={item} />
          ))}
        </div>

        {/* DETAILS */}
        <div className="space-y-8">
          <button
            onClick={onClose}
            className="heading-secondary text-xs text-muted"
          >
            ← Close
          </button>

          <h2 className="heading-primary text-4xl">
            {look.title}
          </h2>

          <blockquote className="text-quote text-xl">
            “{look.inspiration}”
          </blockquote>

          <p className="text-body text-muted">
            {look.tips}
          </p>

          {/* Outfit Breakdown */}
          <div className="space-y-4">
            <h4 className="heading-secondary text-xs">
              Shop the Look
            </h4>

            {look.items.map((item) => (
              <a
                key={item.id}
                href={item.link}
                target="_blank"
                className="flex justify-between border-b border-white/10 pb-2 hover-glow"
              >
                <span>{item.name} — {item.brand}</span>
                <span>{item.price}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ExpandedLook;
