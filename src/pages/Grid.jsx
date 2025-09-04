import React from "react";

const ResponsiveGrid = () => {
  const images = [
    "https://thumbs.dreamstime.com/b/sneakers-glowing-cyberpunk-elements-luminous-style-287495118.jpg",
    "https://wallpapers.com/images/hd/cartoon-sneaker-hlrvgnrcrm5lrbaq.jpg",
    "https://media.craiyon.com/2025-04-21/7c5wO5b0RF22nMPr-veaPg.webp",
    "https://img.freepik.com/premium-vector/neon-outlines-against-darkness-bold-statement-fashion-art-featuring-vibrant-sneakers-d_912214-149961.jpg?semt=ais_hybrid&w=740&q=80",
    "https://img.freepik.com/premium-photo/pair-sneakers-with-neon-green-light-floor_1221953-64073.jpg?w=360",
    "https://media.istockphoto.com/id/1147573658/photo/so-now-all-we-do-is-wait.jpg?s=612x612&w=0&k=20&c=1V7fzprssgbwvxTFrkGxHDKt6AshHK0i7MI6JlyrDRM="
  ];

  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((url, idx) => (
          <div key={idx} className="overflow-hidden rounded-lg shadow-lg">
            <img
              src={url}
              alt={`Sneaker ${idx + 1}`}
              className="w-full h-48 object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResponsiveGrid;
