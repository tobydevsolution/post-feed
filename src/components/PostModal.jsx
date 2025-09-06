import React from "react";
import { motion, AnimatePresence } from "framer-motion";

// PostModal Component
const PostModal = ({ post, onClose }) => {
  return (
    //applying framer-motion animation
    <AnimatePresence>
      {post && (
        <motion.div
          className="fixed inset-0 bg-gray-900 bg-opacity-70 flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto transform scale-95"
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end">
              <button
                onClick={onClose}
                className="text-gray-500 hover:text-gray-800 transition-colors"
                aria-label="Close modal"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-8 h-8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <img
              src={`https://picsum.photos/id/${post.id}/800/400`}
              alt={`Image for post ${post.id}`}
              className="w-full h-auto rounded-lg mb-6 object-cover"
              loading="lazy"
            />
            <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
              {post.title}
            </h2>
            <p className="text-gray-700 text-base leading-relaxed">
              {post.body}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PostModal;
