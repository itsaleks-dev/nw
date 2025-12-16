export const ROUTES = {
  HOME: "/",
  CATALOG: "/catalog",
  PRODUCTS: "/products",
  ABOUT_NEWSHA: "/about-newsha",
  CONTACT_US: "/contact-us",
  COOPERATION: "/cooperation",
  DELIVERY_PAYMENT: "/delivery-payment",
  PRIVACY_POLICY: "/privacy-policy",
  PUBLIC_OFFER: "/public-offer",
  RETURN_EXCHANGE: "/return-exchange",

  CHECKOUT: "/checkout",
  ACCOUNT: "/account",

  CATEGORY_ROUTE: "/catalog/:slug",
  PRODUCT_ROUTE: "/products/:slug",
  NEEDS_ROUTE: "/needs/:slug?",
  CONDITION_ROUTE: "/condition/:slug?",

  category: (slug: string) => `/catalog/${slug}`,
  product: (slug: string) => `/products/${slug}`,
  needs: (slug?: string) => (slug ? `/needs/${slug}` : "/needs"),
  condition: (slug?: string) => (slug ? `/condition/${slug}` : "/condition"),
} as const;
