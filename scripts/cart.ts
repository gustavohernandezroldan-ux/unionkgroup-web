export interface CartItem {
  id: string;
  sku: string;
  name: string;
  price: number | null; // null = "A cotizar"
  quantity: number;
  image?: string;
}

const CART_KEY = 'unionk_cart_v1';

// ⚠️ Luego lo cambiaremos por el número real que tienes en src/config.ts
const WHATSAPP_NUMBER = '584241234567';

export function getCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCart(cart: CartItem[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  window.dispatchEvent(new CustomEvent('cart:updated', { detail: cart }));
}

export function addToCart(product: Omit<CartItem, 'quantity'>, quantity = 1) {
  const cart = getCart();
  const existing = cart.find((i) => i.id === product.id);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }
  saveCart(cart);
}

export function updateQuantity(id: string, quantity: number) {
  const cart = getCart();
  const item = cart.find((i) => i.id === id);
  if (item) {
    item.quantity = Math.max(1, quantity);
    saveCart(cart);
  }
}

export function removeFromCart(id: string) {
  saveCart(getCart().filter((i) => i.id !== id));
}

export function getCartCount(cart: CartItem[]): number {
  return cart.reduce((sum, i) => sum + i.quantity, 0);
}

export function getCartTotal(cart: CartItem[]): number | null {
  const priced = cart.filter((i) => i.price !== null && i.price > 0);
  if (priced.length === 0) return null;
  return priced.reduce((sum, i) => sum + (i.price as number) * i.quantity, 0);
}

export function buildWhatsAppMessage(cart: CartItem[]): string {
  const lines = cart.map((item) => {
    const priceText =
      typeof item.price === 'number' && item.price > 0
        ? `$${(item.price * item.quantity).toFixed(2)}`
        : 'A cotizar';
    return `- ${item.quantity} x ${item.name} (SKU: ${item.sku}) — ${priceText}`;
  });

  const total = getCartTotal(cart);
  const totalLine =
    total !== null ? `Total estimado: $${total.toFixed(2)}` : 'Total: A cotizar';

  return [
    'Hola Unión-K, quiero realizar el siguiente pedido:',
    '',
    ...lines,
    '',
    totalLine,
    '',
    'Quedo atento a disponibilidad y confirmación.',
  ].join('\n');
}

export function openWhatsAppOrder(cart: CartItem[]) {
  const msg = buildWhatsAppMessage(cart);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
}

export function initCart() {
  if (typeof document === 'undefined') return;

  const handler = (e: Event) => {
    const target = (e.target as HTMLElement)?.closest(
      '[data-add-to-cart]'
    ) as HTMLElement | null;
    if (!target) return;

    const id = target.dataset.productId;
    const sku = target.dataset.productSku || id || '';
    const name = target.dataset.productName || 'Producto';
    const priceRaw = target.dataset.productPrice;
    const image = target.dataset.productImage;
    const price = priceRaw && priceRaw !== '' ? Number(priceRaw) : null;

    if (!id) return;

    addToCart({ id, sku, name, price, image });

    const original = target.textContent;
    target.textContent = 'Añadido ✓';
    target.classList.add('is-added');
    setTimeout(() => {
      target.textContent = original;
      target.classList.remove('is-added');
    }, 1800);
  };

  if (!(window as any).__unionkCartInit) {
    document.addEventListener('click', handler);
    (window as any).__unionkCartInit = true;
  }
}