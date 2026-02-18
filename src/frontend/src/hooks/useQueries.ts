import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Product, BlogPost, Order, Cart, SiteSettings } from '../backend';
import { toast } from 'sonner';
import { storeAdminToken, clearAdminToken } from '../admin/AdminAuth';

export function useProducts() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProducts();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useProduct(productId: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Product | null>({
    queryKey: ['product', productId],
    queryFn: async () => {
      if (!actor || !productId) return null;
      try {
        return await actor.getProduct(productId);
      } catch {
        return null;
      }
    },
    enabled: !!actor && !actorFetching && !!productId,
  });
}

export function useProductsByCategory(category: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Product[]>({
    queryKey: ['products', 'category', category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProductsByCategory(category);
    },
    enabled: !!actor && !actorFetching && !!category,
  });
}

export function useCreateProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (product: Product) => {
      if (!actor) throw new Error('Actor not available');
      await actor.createProduct(product);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      toast.success('Product created successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to create product: ${error.message}`);
    },
  });
}

export function useUpdateProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (product: Product) => {
      if (!actor) throw new Error('Actor not available');
      await actor.updateProduct(product);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      toast.success('Product updated successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to update product: ${error.message}`);
    },
  });
}

export function useDeleteProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (productId: string) => {
      if (!actor) throw new Error('Actor not available');
      await actor.deleteProduct(productId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      toast.success('Product deleted successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to delete product: ${error.message}`);
    },
  });
}

export function useCart() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Cart>({
    queryKey: ['cart'],
    queryFn: async () => {
      if (!actor) return { items: [], total: BigInt(0) };
      return actor.getCart();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useAddToCart() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ productId, quantity }: { productId: string; quantity: number }) => {
      if (!actor) throw new Error('Actor not available');
      await actor.addToCart(productId, BigInt(quantity));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      toast.success('Added to cart');
    },
    onError: (error: Error) => {
      toast.error(`Failed to add to cart: ${error.message}`);
    },
  });
}

export function useClearCart() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not available');
      await actor.clearCart();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      toast.success('Cart cleared');
    },
  });
}

export function useCheckout() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ customerName, customerAddress }: { customerName: string; customerAddress: string }) => {
      if (!actor) throw new Error('Actor not available');
      return await actor.checkout(customerName, customerAddress);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      queryClient.invalidateQueries({ queryKey: ['products'] });
      toast.success('Order placed successfully!');
    },
    onError: (error: Error) => {
      toast.error(`Checkout failed: ${error.message}`);
    },
  });
}

export function useOrders() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Order[]>({
    queryKey: ['orders'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllOrders();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useOrder(orderId: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Order | null>({
    queryKey: ['order', orderId],
    queryFn: async () => {
      if (!actor || !orderId) return null;
      return actor.getOrder(orderId);
    },
    enabled: !!actor && !actorFetching && !!orderId,
  });
}

export function useBlogPosts() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<BlogPost[]>({
    queryKey: ['blogPosts'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllBlogPosts();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useBlogPost(postId: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<BlogPost | null>({
    queryKey: ['blogPost', postId],
    queryFn: async () => {
      if (!actor || !postId) return null;
      try {
        return await actor.getBlogPost(postId);
      } catch {
        return null;
      }
    },
    enabled: !!actor && !actorFetching && !!postId,
  });
}

export function useCreateBlogPost() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (post: BlogPost) => {
      if (!actor) throw new Error('Actor not available');
      await actor.createBlogPost(post);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogPosts'] });
      toast.success('Blog post created successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to create blog post: ${error.message}`);
    },
  });
}

export function useUpdateBlogPost() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (post: BlogPost) => {
      if (!actor) throw new Error('Actor not available');
      await actor.updateBlogPost(post);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogPosts'] });
      toast.success('Blog post updated successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to update blog post: ${error.message}`);
    },
  });
}

export function useDeleteBlogPost() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (postId: string) => {
      if (!actor) throw new Error('Actor not available');
      await actor.deleteBlogPost(postId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogPosts'] });
      toast.success('Blog post deleted successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to delete blog post: ${error.message}`);
    },
  });
}

export function useSiteSettings() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<SiteSettings | null>({
    queryKey: ['siteSettings'],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getSiteSettings();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useUpdateSiteSettings() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (settings: SiteSettings) => {
      if (!actor) throw new Error('Actor not available');
      await actor.updateSiteSettings(settings);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['siteSettings'] });
      toast.success('Site settings updated successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to update settings: ${error.message}`);
    },
  });
}

export function useSeedData() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not available');
      await actor.seedData();
    },
    onSuccess: () => {
      queryClient.invalidateQueries();
      toast.success('Demo data seeded successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to seed data: ${error.message}`);
    },
  });
}

// Admin authentication mutations
// Note: These methods will be available once the backend is updated
export function useAdminLogin() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (password: string) => {
      if (!actor) throw new Error('Actor not available');
      // Type assertion for backend method that will be added
      const sessionToken = await (actor as any).adminLogin(password);
      storeAdminToken(sessionToken);
      return sessionToken;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['actor'] });
      queryClient.invalidateQueries({ queryKey: ['isAdmin'] });
    },
    onError: (error: Error) => {
      clearAdminToken();
      throw error;
    },
  });
}

export function useAdminLogout() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (actor) {
        try {
          // Type assertion for backend method that will be added
          await (actor as any).adminLogout();
        } catch (error) {
          console.error('Backend logout failed:', error);
        }
      }
      clearAdminToken();
    },
    onSuccess: () => {
      queryClient.clear();
    },
  });
}

export function useAdminChangePassword() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ oldPassword, newPassword }: { oldPassword: string; newPassword: string }) => {
      if (!actor) throw new Error('Actor not available');
      // Type assertion for backend method that will be added
      await (actor as any).adminChangePassword(oldPassword, newPassword);
      clearAdminToken();
    },
    onSuccess: () => {
      queryClient.clear();
      toast.success('Password changed successfully. Please log in again.');
    },
    onError: (error: Error) => {
      const errorMessage = error?.message || 'Failed to change password';
      if (errorMessage.includes('incorrect') || errorMessage.includes('Unauthorized')) {
        toast.error('Current password is incorrect');
      } else {
        toast.error(`Failed to change password: ${errorMessage}`);
      }
      throw error;
    },
  });
}
