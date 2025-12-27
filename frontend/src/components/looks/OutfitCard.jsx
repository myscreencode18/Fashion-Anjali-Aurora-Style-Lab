// import { motion } from "framer-motion";

// const OutfitCard = ({ outfit,  setActiveLook }) => {
//   return (
//     <motion.div
//       whileHover={{ scale: 1.04 }}
//       className="min-w-[260px] md:min-w-[300px] cursor-pointer"
//     >
//       <div className="relative overflow-hidden">

//         {/* Image */}
//         <img
//           src={outfit.image}
//           alt={outfit.title}
//           className="w-full h-[420px] object-cover"
//         />

//         {/* Hover Overlay */}
//         <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-end p-4">
//           <h3 className="heading-primary text-xl">
//             {outfit.title}
//           </h3>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// export default OutfitCard;
const OutfitCard = ({ outfit, setActiveLook }) => {
  return (
    <div
      onClick={() => setActiveLook(outfit)}
      className="min-w-[260px] md:min-w-[300px]  cursor-pointer"
    >
      <div className="relative  overflow-hidden">
        <img
          src={outfit.image}
          alt={outfit.title}
          className="w-full h-[420px] object-cover"
        />

        <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-end p-4">
          <h3 className="heading-primary text-xl">
            {outfit.title}
          </h3>
        </div>
      </div>
    </div>
  );
};

export default OutfitCard;
