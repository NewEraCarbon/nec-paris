const domain = import.meta.env.VITE_SHOPIFY_DOMAIN;
const storefrontAccessToken = import.meta.env.VITE_SHOPIFY_TOKEN;

async function shopifyQuery(query, variables = {}, attempt = 1) {
  const url = `https://${domain}/api/2026-04/graphql.json`;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": storefrontAccessToken,
      },
      body: JSON.stringify({ query, variables }),
      signal: controller.signal,
    });

    clearTimeout(timeout);
    const result = await response.json();
    if (result.errors) {
      console.error("Erreur GraphQL Shopify:", result.errors);
      return null;
    }
    return result.data;
  } catch (error) {
    if (attempt < 3) {
      await new Promise(r => setTimeout(r, 500 * attempt));
      return shopifyQuery(query, variables, attempt + 1);
    }
    console.error("Erreur de connexion à l'API Shopify:", error);
    return null;
  }
}

// =========================================================
// 1. REQUÊTE POUR LE CATALOGUE & LE BIKE BUILDER
// =========================================================
export async function getProducts() {
  const query = `
    query getProducts {
      products(first: 250) {
        edges {
          node {
            id
            title
            handle
            description
            productType
            tags
            options {
              name
              values
            }
            images(first: 1) {
              edges {
                node {
                  url
                }
              }
            }
            variants(first: 25) {
              edges {
                node {
                  id
                  weight
                  weightUnit
                  availableForSale
                  price {
                    amount
                    currencyCode
                  }
                  selectedOptions {
                    name
                    value
                  }
                }
              }
            }
            priceRange {
              minVariantPrice {
                amount
              }
            }
          }
        }
      }
    }
  `;

  const data = await shopifyQuery(query);
  return data?.products?.edges?.map(edge => edge.node) ?? [];
}

// =========================================================
// 2. REQUÊTE POUR LA PAGE PRODUIT UNIQUE
// =========================================================
export async function getProductByHandle(handle) {
  const query = `
    query getProductByHandle($handle: String!) {
      product(handle: $handle) {
        id
        title
        handle
        description
        productType
        tags
        options {
          name
          values
        }
        images(first: 20) {
          edges {
            node {
              url
              altText
            }
          }
        }
        variants(first: 25) {
          edges {
            node {
              id
              title
              availableForSale
              weight
              weightUnit
              image {
                url
              }
              price {
                amount
                currencyCode
              }
              selectedOptions {
                name
                value
              }
            }
          }
        }
      }
    }
  `;

  const data = await shopifyQuery(query, { handle });
  return data ? data.product : null;
}

// =========================================================
// 3. CART API
// =========================================================
const CART_FIELDS = `
  id
  checkoutUrl
  lines(first: 50) {
    edges {
      node {
        id
        quantity
        merchandise {
          ... on ProductVariant {
            id
            title
            price { amount currencyCode }
            product {
              title
              images(first: 1) { edges { node { url } } }
            }
          }
        }
      }
    }
  }
  cost {
    totalAmount { amount currencyCode }
  }
`;

export async function createCart(variantId, quantity = 1) {
  const query = `
    mutation cartCreate($input: CartInput!) {
      cartCreate(input: $input) {
        cart { ${CART_FIELDS} }
      }
    }
  `;
  const data = await shopifyQuery(query, {
    input: { lines: [{ merchandiseId: variantId, quantity }] },
  });
  return data?.cartCreate?.cart ?? null;
}

export async function addToCart(cartId, variantId, quantity = 1) {
  const query = `
    mutation cartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
      cartLinesAdd(cartId: $cartId, lines: $lines) {
        cart { ${CART_FIELDS} }
      }
    }
  `;
  const data = await shopifyQuery(query, {
    cartId,
    lines: [{ merchandiseId: variantId, quantity }],
  });
  return data?.cartLinesAdd?.cart ?? null;
}

export async function removeFromCart(cartId, lineId) {
  const query = `
    mutation cartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
      cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
        cart { ${CART_FIELDS} }
      }
    }
  `;
  const data = await shopifyQuery(query, { cartId, lineIds: [lineId] });
  return data?.cartLinesRemove?.cart ?? null;
}

export async function updateCartLine(cartId, lineId, quantity) {
  const query = `
    mutation cartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
      cartLinesUpdate(cartId: $cartId, lines: $lines) {
        cart { ${CART_FIELDS} }
      }
    }
  `;
  const data = await shopifyQuery(query, {
    cartId,
    lines: [{ id: lineId, quantity }],
  });
  return data?.cartLinesUpdate?.cart ?? null;
}

export async function fetchCart(cartId) {
  const query = `
    query getCart($cartId: ID!) {
      cart(id: $cartId) { ${CART_FIELDS} }
    }
  `;
  const data = await shopifyQuery(query, { cartId });
  return data?.cart ?? null;
}