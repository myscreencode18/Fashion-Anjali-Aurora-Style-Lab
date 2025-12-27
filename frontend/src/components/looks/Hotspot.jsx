// const Hotspot = ({ item }) => {
//   return (
//     <div
//       className="absolute group"
//       style={{
//         left: `${item.x}%`,
//         top: `${item.y}%`,
//       }}
//     >
//       {/* Dot */}
//       <div className="w-3 h-3 bg-[var(--color-accent-cyan)] rounded-full cursor-pointer"></div>

//       {/* Tooltip */}
//       <div className="absolute left-6 top-1/2 -translate-y-1/2 bg-black px-4 py-2 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
//         <p>{item.name}</p>
//         <span className="text-xs text-muted">
//           {item.brand} • {item.price}
//         </span>
//       </div>
//     </div>
//   );
// };

// export default Hotspot;
const Hotspot = ({ item }) => {
  return (
    <a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      className="absolute group"
      style={{
        left: `${item.x}%`,
        top: `${item.y}%`,
      }}
    >
      {/* Dot */}
      <div className="w-3 h-3 bg-[var(--color-accent-cyan)] rounded-full cursor-pointer"></div>

      {/* Tooltip */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 bg-black px-4 py-2 text-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        <p>{item.name}</p>
        <span className="text-xs text-muted">
          {item.brand} • {item.price}
        </span>
      </div>
    </a>
  );
};

export default Hotspot;
