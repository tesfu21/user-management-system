import { useEffect, useState, useContext } from "react";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const { token, user } = useContext(AuthContext);

  const fetchPosts = async () => {
    try {
      const res = await API.get("/posts"); // interceptor attaches token
      setPosts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this post?")) return;
    try {
      await API.delete(`/posts/${id}`);
      setPosts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete post");
    }
  };

  const handleUpdate = async (id, oldTitle, oldContent) => {
    const newTitle = prompt("Edit title:", oldTitle);
    const newContent = prompt("Edit content:", oldContent);

    if (newTitle === null && newContent === null) return;

    try {
      await API.put(`/posts/${id}`, {
        title: newTitle ?? oldTitle,
        content: newContent ?? oldContent,
      });
      fetchPosts();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update post");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        All Posts
      </h2>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition duration-300 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {p.title}
              </h3>
              <p className="text-gray-600">{p.content}</p>
              <small className="text-gray-400 mt-4 block">By: {p.username}</small>
            </div>

            {/* owner-only buttons (compare user.id with post.user_id) */}
            {user && Number(user.id) === Number(p.user_id) && (
              <div className="flex justify-end gap-2 mt-4">
                <button
                  onClick={() => handleUpdate(p.id, p.title, p.content)}
                  className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
                >
                  Update
                </button>
                <button
                  onClick={() => handleDelete(p.id)}
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}




