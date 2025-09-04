import React from "react";

const images = [
  "https://img.pikbest.com/wp/202408/wallpaper-hd-sunglasses-free-download_9595549.jpg!w700wp",
  "https://static.vecteezy.com/system/resources/thumbnails/039/023/752/small/ai-generated-sunglasses-reflection-sunset-outdoors-fashion-city-life-generated-by-ai-photo.jpg",
  "https://images.unsplash.com/photo-1577803645773-f96470509666?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c3VuZ2xhc3Nlc3xlbnwwfHwwfHx8MA%3D%3D",
  "https://static.vecteezy.com/system/resources/thumbnails/069/200/684/small/the-stylish-sunglasses-reflecting-the-warm-glow-of-the-sunset-in-nature-photo.jpeg",
  "https://png.pngtree.com/thumb_back/fh260/background/20250812/pngtree-stylish-sunglasses-with-gold-metal-frames-resting-on-a-textured-teal-image_17902962.webp",
  "https://c4.wallpaperflare.com/wallpaper/720/478/391/sun-glasses-wallpaper-preview.jpg",
  "https://thumbs.dreamstime.com/b/blue-sunglasses-sky-background-blue-sunglasses-sky-background-round-glass-sunglass-background-blue-258631411.jpg",
  "https://c4.wallpaperflare.com/wallpaper/1/465/202/sunglasses-wallpaper-preview.jpg"
];

const Sunglass = () => {
  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-4xl font-bold text-center mb-8" style={{ fontFamily: "'Story Script', cursive" }}>
        STYLISH SUNGLASSES
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {images.map((url, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-lg shadow-lg transform hover:scale-105 transition duration-300"
          >
            <img
              src={url}
              alt={`Sunglass ${index + 1}`}
              className="w-full h-64 object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sunglass;
