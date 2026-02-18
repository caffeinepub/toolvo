import { useParams, Link } from '@tanstack/react-router';
import { useBlogPosts } from '../../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import { getBlogPostCoverUrl } from '../utils/media';
import NotFoundPage from './NotFoundPage';

export default function BlogPostPage() {
  const { slug } = useParams({ strict: false });
  const { data: blogPosts = [] } = useBlogPosts();

  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return <NotFoundPage />;
  }

  return (
    <div className="container py-12">
      <div className="max-w-4xl mx-auto">
        <Link to="/blogs">
          <Button variant="ghost" className="mb-6 gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Button>
        </Link>

        <article>
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{post.title}</h1>
            <p className="text-xl text-muted-foreground">{post.excerpt}</p>
          </div>

          <div className="aspect-video w-full overflow-hidden rounded-lg mb-8 bg-muted">
            <img
              src={getBlogPostCoverUrl(post)}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          <Card>
            <CardContent className="prose prose-lg max-w-none p-8">
              <div dangerouslySetInnerHTML={{ __html: post.body.replace(/\n/g, '<br />') }} />
            </CardContent>
          </Card>
        </article>
      </div>
    </div>
  );
}
