import type { Product, BlogPost } from '../../backend';

export function getProductImageUrl(product: Product): string {
  if (product.image) {
    return product.image.getDirectURL();
  }
  
  if (product.externalImageUrl) {
    return product.externalImageUrl;
  }
  
  return '/assets/generated/product-placeholders.dim_2048x2048.png';
}

export function getBlogPostCoverUrl(post: BlogPost): string {
  if (post.coverImage) {
    return post.coverImage.getDirectURL();
  }
  
  return '/assets/generated/hero-workbench.dim_1920x900.png';
}
