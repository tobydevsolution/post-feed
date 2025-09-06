import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import SearchBar from "./components/SearchBar.jsx";
import PostCard from "./components/PostCard.jsx";
import PostModal from "./components/PostModal.jsx";
import "./styles.css";

// Main App component setup
export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPost, setSelectedPost] = useState(null);

  // Fetch posts from the API on component mount
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts"
        );
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        setPosts(data);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  // Filter posts based on search query
  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handle opening and closing the modal
  const handleOpenModal = (post) => setSelectedPost(post);
  const handleCloseModal = () => setSelectedPost(null);

  // Conditional rendering for UI states
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-xl font-medium text-gray-700">
        Loading posts...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen text-xl font-medium text-red-500">
        Error: {error.message}. Please try again later.
      </div>
    );
  }

  // Main application UI
  return (
    <div className="min-h-screen bg-gray-100 p-8 font-sans">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold text-gray-800 text-center mb-8">
          My Post Feed
        </h1>
        <div className="mb-8">
          <SearchBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        </div>

        {filteredPosts.length === 0 ? (
          <div className="flex justify-center items-center text-gray-500 text-lg py-16">
            No posts found matching your search.
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {filteredPosts.map((post, index) => (
              <PostCard
                key={post.id}
                post={post}
                onClick={() => handleOpenModal(post)}
                index={index}
              />
            ))}
          </motion.div>
        )}
      </div>

      <PostModal post={selectedPost} onClose={handleCloseModal} />
    </div>
  );
}
