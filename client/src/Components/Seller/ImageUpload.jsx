import React, { useState } from "react";

const ImageUpload = ({ onImagesChange }) => {
  const [images, setImages] = useState([]);

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    const previews = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    const updatedImages = [...images, ...previews];
    setImages(updatedImages);
    onImagesChange(updatedImages.map((img) => img.file));
  };

  const handleRemove = (index) => {
    const updated = images.filter((_, i) => i !== index);
    setImages(updated);
    onImagesChange(updated.map((img) => img.file));
  };

  return (
    <div className="border rounded-lg p-4 bg-gray-50">
      <label className="block text-sm font-medium mb-2">Product Images</label>
      <div className="flex flex-wrap gap-3">
        {images.map((img, i) => (
          <div key={i} className="relative">
            <img
              src={img.preview}
              alt="preview"
              className="h-20 w-20 object-cover rounded-lg"
            />
            <button
              type="button"
              onClick={() => handleRemove(i)}
              className="absolute top-0 right-0 bg-red-600 text-white text-xs px-1 rounded"
            >
              ✕
            </button>
          </div>
        ))}
        <label className="h-20 w-20 flex items-center justify-center border-2 border-dashed rounded-lg cursor-pointer text-gray-400 hover:bg-gray-100">
          +
          <input
            type="file"
            multiple
            className="hidden"
            onChange={handleImageChange}
          />
        </label>
      </div>
    </div>
  );
};

export default ImageUpload;
