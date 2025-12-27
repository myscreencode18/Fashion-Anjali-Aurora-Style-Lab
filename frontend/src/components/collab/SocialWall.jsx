import { socialPosts } from "../../data/socialPosts";

const SocialWall = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {socialPosts.map((post) => (
        <a
          key={post.id}
          href={post.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative overflow-hidden rounded-xl shadow-md"
        >
          <img
            src={post.image}
            alt={post.caption}
            className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-500"></div>
          <div className="absolute bottom-4 left-4 text-white">
            <p className="text-sm">{post.caption}</p>
            <p className="text-xs mt-1">{post.likes} ❤️ • {post.comments} 💬</p>
          </div>
        </a>
      ))}
    </div>
  );
};

export default SocialWall;
