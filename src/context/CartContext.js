'use client';

import { createContext, useContext, useState, useEffect, useRef } from 'react';

const STORAGE_KEY = 'enabled_cart';

// Each cart item: { id, quantity, name, price, image } — everything needed to display, no merge needed
function loadCart() {
    if (typeof window === 'undefined') return [];
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        const arr = JSON.parse(raw);
        if (!Array.isArray(arr)) return [];
        return arr.filter((x) => x && x.id != null).map((x) => ({
            id: String(x.id),
            quantity: Math.max(1, Number(x.quantity) || 1),
            name: x.name || 'Product',
            price: Number(x.price) || 0,
            image: x.image || '/Girly.png',
        }));
    } catch {
        return [];
    }
}

function saveCart(items) {
    if (typeof window === 'undefined') return;
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
        console.error('Failed to save cart', e);
    }
}

const CartContext = createContext();

export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState([]);
    const didLoad = useRef(false);
    const skipSave = useRef(true);

    useEffect(() => {
        if (didLoad.current) return;
        didLoad.current = true;
        const loaded = loadCart();
        setCartItems(loaded);
    }, []);

    useEffect(() => {
        if (skipSave.current) {
            skipSave.current = false;
            return;
        }
        saveCart(cartItems);
    }, [cartItems]);

    const addToCart = (product) => {
        const id = String(product?.id ?? product?._id ?? '');
        if (!id) return;
        const name = product?.name || product?.title || 'Product';
        const price = Number(product?.price) || 0;
        const image = product?.image || product?.imageUrl || '/Girly.png';

        setCartItems((prev) => {
            const i = prev.findIndex((x) => String(x.id) === id);
            const next = i >= 0
                ? (() => { const n = [...prev]; n[i] = { ...n[i], quantity: (n[i].quantity || 1) + 1 }; return n; })()
                : [...prev, { id, quantity: 1, name, price, image }];
            return next;
        });
    };

    const removeFromCart = (productId) => {
        const id = String(productId);
        setCartItems((prev) => prev.filter((x) => String(x.id) !== id));
    };

    const updateQuantity = (productId, quantity) => {
        if (quantity < 1) return;
        const id = String(productId);
        setCartItems((prev) =>
            prev.map((x) => (String(x.id) === id ? { ...x, quantity } : x))
        );
    };

    const clearCart = () => setCartItems([]);

    const cartCount = cartItems.reduce((n, x) => n + (x.quantity || 1), 0);
    const cartTotal = cartItems.reduce((s, x) => s + (x.price || 0) * (x.quantity || 1), 0);

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                cartCount,
                cartTotal,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart must be used within CartProvider');
    return ctx;
}
