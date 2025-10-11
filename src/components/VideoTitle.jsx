// import { Play, Info } from "lucide-react";

// const VideoTitle = ({ title, overview }) => {
//   return (
//     <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-black via-black/60 to-transparent flex flex-col justify-center px-12 text-white z-20">
//       <h1 className="text-5xl font-bold mb-4 max-w-2xl drop-shadow-lg">{title}</h1>
//       <p className="text-lg max-w-xl mb-6 text-gray-200 drop-shadow-md line-clamp-3">
//         {overview}
//       </p>
//       <div className="flex gap-4">
//         <button className="flex items-center gap-2 bg-white text-black px-6 py-2 rounded-md font-semibold hover:bg-gray-200 transition">
//           <Play size={20} /> Play
//         </button>
//         <button className="flex items-center gap-2 bg-gray-500/70 text-white px-6 py-2 rounded-md font-semibold hover:bg-gray-500 transition">
//           <Info size={20} /> More Info
//         </button>
//       </div>
//     </div>
//   );
// };

// export default VideoTitle;

import { Play, Info } from "lucide-react";

const VideoTitle = ({ title, overview }) => {
  return (
    <div className="absolute w-full aspect-video bg-gradient-to-r from-black via-black/40 to-transparent flex flex-col justify-center px-12 text-white z-20">
      <h1 className="text-5xl font-bold mb-4 max-w-2xl drop-shadow-lg">{title}</h1>
      <p className="text-lg max-w-xl mb-6 text-gray-200 drop-shadow-md line-clamp-3">
        {overview}
      </p>
      <div className="flex gap-4">
        <button className="flex items-center gap-2 bg-white text-black px-6 py-2 rounded-md font-semibold hover:bg-gray-100/10 hover:text-white transition">
          <Play size={20} /> Play
        </button>
        <button className="flex items-center gap-2 bg-gray-300/10 text-white px-6 py-2 rounded-md font-semibold hover:bg-gray-800/30 transition">
          <Info size={20} /> More Info
        </button>
      </div>
    </div>
  );
};

export default VideoTitle;
