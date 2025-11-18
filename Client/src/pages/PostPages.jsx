import { useState } from "react";
import PostForm from "../components/PostForm";
import PostList from "../components/PostList";

const PostPages = () => {
  const [selectedPost, setSelectedPost] = useState(null);
  const [refresh, setRefresh] = useState(0);

  const handleSuccess = () => {
    setSelectedPost(null); 
    setRefresh((prev) => prev + 1);
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4">Manajemen Post</h2>

      <PostForm
        post={selectedPost}  
        onSuccess={handleSuccess}
        />

      <PostList
        key={refresh}
        onEdit={setSelectedPost} 
      />
    </div>
  );
};

export default PostPages;