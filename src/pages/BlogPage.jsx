import { useRef } from 'react';
import Container from '../components/common/Container';
import BlogCard from '../components/cards/BlogCard';
import useGsapReveal from '../hooks/useGsapReveal';

function BlogPage({ content }) {
  const ref = useRef(null);
  useGsapReveal(ref);

  return (
    <div ref={ref}>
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
