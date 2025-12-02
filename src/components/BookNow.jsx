import React from "react";
import toast, { Toaster } from "react-hot-toast";

const notify = () => toast.success("Booking completed successfully!");
const BookNow = () => {
  return (
    <div>
      <Toaster toastOptions={{ removeDelay: 2000 }} />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.target.reset();
          notify();
        }}
        className="space-y-3"
      >
        <div>
          <label className="text-sm text-gray-600">Your Name</label>
          <input
            type="text"
            required
            placeholder="Enter your name"
            className="mt-1 w-full p-2 border rounded"
          />
        </div>

        <div>
          <label className="text-sm text-gray-600">Your Email</label>
          <input
            type="email"
            required
            placeholder="Enter your email"
            className="mt-1 w-full p-2 border rounded"
          />
        </div>

        <button
          type="submit"
          className="w-full px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          Book Now
        </button>
      </form>
    </div>
  );
};

export default BookNow;
