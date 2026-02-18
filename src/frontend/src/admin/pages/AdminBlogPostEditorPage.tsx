import { useState, useEffect } from 'react';
import { useParams, useNavigate } from '@tanstack/react-router';
import { useBlogPost, useCreateBlogPost, useUpdateBlogPost } from '../../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import type { BlogPost } from '../../backend';

export default function AdminBlogPostEditorPage() {
  const { id } = useParams({ strict: false });
  const navigate = useNavigate();
  const isNew = id === 'new';
  
  const { data: existingPost } = useBlogPost(isNew ? '' : id || '');
  const createBlogPost = useCreateBlogPost();
  const updateBlogPost = useUpdateBlogPost();

  const [formData, setFormData] = useState({
    id: '',
    title: '',
    slug: '',
    excerpt: '',
    body: '',
  });

  useEffect(() => {
    if (existingPost && !isNew) {
      setFormData({
        id: existingPost.id,
        title: existingPost.title,
        slug: existingPost.slug,
        excerpt: existingPost.excerpt,
        body: existingPost.body,
      });
    }
  }, [existingPost, isNew]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const post: BlogPost = {
      id: isNew ? formData.slug : formData.id,
      title: formData.title,
      slug: formData.slug,
      excerpt: formData.excerpt,
      body: formData.body,
    };

    try {
      if (isNew) {
        await createBlogPost.mutateAsync(post);
      } else {
        await updateBlogPost.mutateAsync(post);
      }
      navigate({ to: '/admin/blogs' });
    } catch (error) {
      console.error('Failed to save blog post:', error);
    }
  };

  return (
    <div className="space-y-6">
      <Button variant="ghost" onClick={() => navigate({ to: '/admin/blogs' })} className="gap-2">
        <ArrowLeft className="h-4 w-4" />
        Back to Blog Posts
      </Button>

      <div>
        <h1 className="text-3xl font-bold">{isNew ? 'Add Blog Post' : 'Edit Blog Post'}</h1>
        <p className="text-muted-foreground">
          {isNew ? 'Create a new blog post' : 'Update blog post content'}
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>Post Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              <div>
                <Label htmlFor="slug">Slug</Label>
                <Input
                  id="slug"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  required
                  disabled={!isNew}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="excerpt">Excerpt</Label>
              <Textarea
                id="excerpt"
                value={formData.excerpt}
                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                rows={3}
                required
              />
            </div>

            <div>
              <Label htmlFor="body">Body</Label>
              <Textarea
                id="body"
                value={formData.body}
                onChange={(e) => setFormData({ ...formData, body: e.target.value })}
                rows={12}
                required
              />
            </div>

            <div className="flex gap-4">
              <Button type="submit" disabled={createBlogPost.isPending || updateBlogPost.isPending}>
                {isNew ? 'Create Post' : 'Update Post'}
              </Button>
              <Button type="button" variant="outline" onClick={() => navigate({ to: '/admin/blogs' })}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
