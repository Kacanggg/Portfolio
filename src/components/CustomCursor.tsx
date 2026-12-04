// import { useEffect, useState } from "react";
// import { motion } from "framer-motion";

// export default function CustomCursor() {
//   const [position, setPosition] = useState({ x: 0, y: 0 });
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const handleMouseMove = (event: MouseEvent) => {
//       setPosition({
//         x: event.clientX,
//         y: event.clientY,
//       });
//       setVisible(true);
//     };

//     const handleMouseLeave = () => setVisible(false);
//     const handleMouseEnter = () => setVisible(true);

//     window.addEventListener("mousemove", handleMouseMove);
//     document.addEventListener("mouseleave", handleMouseLeave);
//     document.addEventListener("mouseenter", handleMouseEnter);

//     return () => {
//       window.removeEventListener("mousemove", handleMouseMove);
//       document.removeEventListener("mouseleave", handleMouseLeave);
//       document.removeEventListener("mouseenter", handleMouseEnter);
//     };
//   }, []);

//   return (
//     <>
//       <motion.div
//         className="pointer-events-none fixed left-0 top-0 z-90 hidden h-4 w-4 rounded-full border border-cyan-400 md:block"
//         animate={{
//           x: position.x - 8,
//           y: position.y - 8,
//           opacity: visible ? 1 : 0,
//         }}
//         transition={{
//           type: "spring",
//           stiffness: 500,
//           damping: 28,
//         }}
//       />
//     </>
//   );
// }
