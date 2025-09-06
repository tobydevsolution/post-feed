import React from "react";
import { motion } from "framer-motion";

// PostCard Component
const PostCard = ({ post, onClick, index }) => {
  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg p-6 cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-[1.02] flex flex-col"
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <img
        src={`https://picsum.photos/id/${post.id}/400/200`}
        alt={`Image for post ${post.id}`}
        className="w-full h-auto rounded-lg mb-4 object-cover"
        loading="lazy"
      />
      <h3 className="text-lg font-bold text-gray-800 mb-2 truncate">
        {post.title}
      </h3>
      <p className="text-gray-600 line-clamp-3">{post.body}</p>
    </motion.div>
  );
};

export default PostCard;
