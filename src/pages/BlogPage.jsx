import { useRef } from 'react';
import Container from '../components/common/Container';
import BlogCard from '../components/cards/BlogCard';
import Seo from '../components/common/Seo';
import useGsapReveal from '../hooks/useGsapReveal';

function BlogPage({ content }) {
  const ref = useRef(null);
  useGsapReveal(ref);

  return (
    <div ref={ref}>
      <Seo
        title="Blog and Industrial Insights"
        description="Read Bharat Industry articles on industrial engineering, stainless steel work, process improvement, smart manufacturing, and production-focused steel solutions."
        keywords="industrial blog, stainless steel work insights, steel manufacturing blog, precision engineering articles, fabrication industry trends"
        path="/blog"
        image={content.posts[0]?.image}
      />

      <section className="page-hero blue small">
        <Container>
          <h1>Blog</h1>
          <p>Insights on manufacturing, engineering, and industrial transformation.</p>
        </Container>
      </section>

      <section className="section-white">
        <Container className="cards-grid three">
          {content.posts.map((post) => <BlogCard key={post.id} post={post} />)}
        </Container>
      </section>
    </div>
  );
}

export default BlogPage;
