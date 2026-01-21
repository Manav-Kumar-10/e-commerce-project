import React, { useRef } from "react";
import axios from "axios";
const InputForm = () => {
  const nameRef = useRef(null);
  const priceRef = useRef(null);
  const brandRef = useRef(null);
  const categoryRef = useRef(null);
  const availabilityRef = useRef(null);
  const descriptionRef = useRef(null);
  const imageRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const product = {
      name: nameRef.current.value,
      description: descriptionRef.current.value,
      brand: brandRef.current.value,
      price: parseFloat(priceRef.current.value),
      category: categoryRef.current.value,
      available: availabilityRef.current.checked,
      productAvailable: availabilityRef.current.checked,
      imageUrl: imageRef.current.value,
    };

    try {
      const response = await axios.post(
        "http://localhost:8080/api/product",
        product,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      console.log("Response:", response.data);
      alert("Product added successfully!");
      e.target.reset();
    } catch (error) {
      console.error("Error adding product:", error);
      alert("Failed to add product. Check console for details.");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-slate-500 p-4">
      <div className="w-full max-w-lg bg-slate-400 p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-center text-gray-950 mb-6">
          Add New Product
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-900 mb-1">
              Product Name
            </label>
            <input
              type="text"
              ref={nameRef}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-600"
              placeholder="e.g. iPhone 15"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-900 mb-1">
              Description
            </label>
            <input
              type="text"
              ref={descriptionRef}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-600"
              placeholder="Short description"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-900 mb-1">
                Brand
              </label>
              <input
                type="text"
                ref={brandRef}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-600"
                placeholder="Brand"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-900 mb-1">
                Category
              </label>
              <input
                type="text"
                ref={categoryRef}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-600"
                placeholder="Category"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-900 mb-1">
              Price
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-500">$</span>
              <input
                type="number"
                step="0.01"
                ref={priceRef}
                className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-600"
                placeholder="0.00"
              />
            </div>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              ref={availabilityRef}
              id="availCheck"
              className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label
              htmlFor="availCheck"
              className="ml-2 block text-sm text-gray-900"
            >
              Product is currently available
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-900 mb-1">
              Product Image
            </label>
            <input
              type="url"
              ref={imageRef}
              placeholder="Add image URL"
              className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-600"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-slate-900 text-white font-bold py-2 px-4 rounded-md hover:bg-slate-950 transition duration-300 ease-in-out transform hover:scale-[1.02]"
          >
            Submit Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default InputForm;
