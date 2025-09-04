import React from "react";

const Hats = () => {
  const hats = [
    "https://images.unsplash.com/photo-1533055640609-24b498dfd74c?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aGF0c3xlbnwwfHwwfHx8MA%3D%3D",
    "https://images.alphacoders.com/695/695203.jpg",
    "https://c1.wallpaperflare.com/preview/560/157/204/objects.jpg"
  ];

  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {hats.map((url, idx) => (
          <div key={idx} className="overflow-hidden rounded-lg shadow-lg">
            <img
              src={url}
              alt={`Hat ${idx + 1}`}
              className="w-full h-48 object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hats;
