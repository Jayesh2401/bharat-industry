function BlogCard({ post }) {
  return (
    <article className="blog-card" data-reveal>
      <img src={post.image} alt={post.title} loading="lazy" />
      <div>
        <p>{new Date(post.date).toLocaleDateString()}</p>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
      </div>
    </article>
  );
}

export default BlogCard;
