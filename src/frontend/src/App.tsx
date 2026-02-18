import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import HomePage from './storefront/pages/HomePage';
import AboutPage from './storefront/pages/AboutPage';
import CollectionPage from './storefront/pages/CollectionPage';
import CategoryPage from './storefront/pages/CategoryPage';
import ProductDetailPage from './storefront/pages/ProductDetailPage';
import BlogsPage from './storefront/pages/BlogsPage';
import BlogPostPage from './storefront/pages/BlogPostPage';
import ContactPage from './storefront/pages/ContactPage';
import CartPage from './storefront/pages/CartPage';
import CheckoutPage from './storefront/pages/CheckoutPage';
import PrivacyPolicyPage from './storefront/pages/PrivacyPolicyPage';
import ReturnPolicyPage from './storefront/pages/ReturnPolicyPage';
import TermsAndConditionsPage from './storefront/pages/TermsAndConditionsPage';
import LicensingPage from './storefront/pages/LicensingPage';
import StyleGuidePage from './storefront/pages/StyleGuidePage';
import NotFoundPage from './storefront/pages/NotFoundPage';
import StorefrontLayout from './storefront/components/StorefrontLayout';
import AdminLayout from './admin/AdminLayout';
import AdminLoginPage from './admin/pages/AdminLoginPage';
import AdminDashboardPage from './admin/pages/AdminDashboardPage';
import AdminProductsPage from './admin/pages/AdminProductsPage';
import AdminProductEditorPage from './admin/pages/AdminProductEditorPage';
import AdminInventoryPage from './admin/pages/AdminInventoryPage';
import AdminCategoriesPage from './admin/pages/AdminCategoriesPage';
import AdminBlogPostsPage from './admin/pages/AdminBlogPostsPage';
import AdminBlogPostEditorPage from './admin/pages/AdminBlogPostEditorPage';
import AdminOrdersPage from './admin/pages/AdminOrdersPage';
import AdminOrderDetailPage from './admin/pages/AdminOrderDetailPage';
import AdminSiteSettingsPage from './admin/pages/AdminSiteSettingsPage';
import AdminGuard from './admin/AdminGuard';
import { ThemeProvider } from './theme/ThemeProvider';
import { Toaster } from '@/components/ui/sonner';

const rootRoute = createRootRoute({
  component: () => <StorefrontLayout />,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/about',
  component: AboutPage,
});

const collectionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/collection',
  component: CollectionPage,
});

const categoryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/category/$category',
  component: CategoryPage,
});

const productRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/products/$slug',
  component: ProductDetailPage,
});

const blogsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/blogs',
  component: BlogsPage,
});

const blogPostRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/blogs/$slug',
  component: BlogPostPage,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/contact',
  component: ContactPage,
});

const cartRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/cart',
  component: CartPage,
});

const checkoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/checkout',
  component: CheckoutPage,
});

const privacyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/privacy-policy',
  component: PrivacyPolicyPage,
});

const returnPolicyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/return-policy',
  component: ReturnPolicyPage,
});

const termsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/terms-conditions',
  component: TermsAndConditionsPage,
});

const licensingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/licensing',
  component: LicensingPage,
});

const styleGuideRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/style-guide',
  component: StyleGuidePage,
});

const adminRootRoute = createRootRoute({
  component: () => <AdminLayout />,
});

const adminLoginRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: '/admin/login',
  component: AdminLoginPage,
});

const adminDashboardRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: '/admin',
  component: () => <AdminGuard><AdminDashboardPage /></AdminGuard>,
});

const adminProductsRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: '/admin/products',
  component: () => <AdminGuard><AdminProductsPage /></AdminGuard>,
});

const adminProductEditorRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: '/admin/products/$id',
  component: () => <AdminGuard><AdminProductEditorPage /></AdminGuard>,
});

const adminInventoryRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: '/admin/inventory',
  component: () => <AdminGuard><AdminInventoryPage /></AdminGuard>,
});

const adminCategoriesRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: '/admin/categories',
  component: () => <AdminGuard><AdminCategoriesPage /></AdminGuard>,
});

const adminBlogPostsRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: '/admin/blogs',
  component: () => <AdminGuard><AdminBlogPostsPage /></AdminGuard>,
});

const adminBlogPostEditorRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: '/admin/blogs/$id',
  component: () => <AdminGuard><AdminBlogPostEditorPage /></AdminGuard>,
});

const adminOrdersRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: '/admin/orders',
  component: () => <AdminGuard><AdminOrdersPage /></AdminGuard>,
});

const adminOrderDetailRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: '/admin/orders/$id',
  component: () => <AdminGuard><AdminOrderDetailPage /></AdminGuard>,
});

const adminSettingsRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: '/admin/settings',
  component: () => <AdminGuard><AdminSiteSettingsPage /></AdminGuard>,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  aboutRoute,
  collectionRoute,
  categoryRoute,
  productRoute,
  blogsRoute,
  blogPostRoute,
  contactRoute,
  cartRoute,
  checkoutRoute,
  privacyRoute,
  returnPolicyRoute,
  termsRoute,
  licensingRoute,
  styleGuideRoute,
]);

const adminRouteTree = adminRootRoute.addChildren([
  adminLoginRoute,
  adminDashboardRoute,
  adminProductsRoute,
  adminProductEditorRoute,
  adminInventoryRoute,
  adminCategoriesRoute,
  adminBlogPostsRoute,
  adminBlogPostEditorRoute,
  adminOrdersRoute,
  adminOrderDetailRoute,
  adminSettingsRoute,
]);

const router = createRouter({ routeTree });
const adminRouter = createRouter({ routeTree: adminRouteTree });

function App() {
  const isAdminRoute = window.location.pathname.startsWith('/admin');

  return (
    <ThemeProvider>
      <RouterProvider router={isAdminRoute ? adminRouter : router} />
      <Toaster />
    </ThemeProvider>
  );
}

export default App;
