const CART_KEY = 'ezgames_cart';

export const getCart = () => {
    const cartJson = localStorage.getItem(CART_KEY);
    return cartJson ? JSON.parse(cartJson) : [];
};

export const saveCart = (cart) => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));

    window.dispatchEvent(new CustomEvent('cart-updated'));
};

export const getCartCount = () => {
    const cart = getCart();
    return cart.reduce((total, item) => total + item.quantity, 0);
};

export const getCartTotal = () => {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.book.price * item.quantity), 0);
};

export const addToCart = (book, quantity = 1) => {
    const cart = getCart();
    const existingItem = cart.find(item => item.book.id === book.id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ book, quantity });
    }
    
    saveCart(cart);
};

export const updateQuantity = (bookId, newQuantity) => {
    let cart = getCart();
    const item = cart.find(item => item.book.id === bookId);
    
    if (item) {
        if (newQuantity <= 0) {
            cart = cart.filter(item => item.book.id !== bookId);
        } else {
            item.quantity = newQuantity;
        }
        saveCart(cart);
    }
};

export const removeFromCart = (bookId) => {
    let cart = getCart();
    cart = cart.filter(item => item.book.id !== bookId);
    saveCart(cart);
};
