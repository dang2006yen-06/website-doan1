import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
    id: number;
    name: string;
    price: number;
    img: string;
    quantity: number;
}

export interface BookingInfo {
    firstName: string;
    lastName: string;
    companyName: string;
    address: string;
    city: string;
    country: string;
    postcode: string;
    mobile: string;
    email: string;
    notes: string;
}

interface AppState {
    // Cart State
    cartItems: CartItem[];
    addToCart: (product: any) => void;
    removeFromCart: (id: number) => void;
    updateQuantity: (id: number, quantity: number) => void;
    clearCart: () => void;
    getCartTotal: () => number;
    getCartCount: () => number;

    // Booking State
    bookingInfo: BookingInfo;
    setBookingInfo: (info: Partial<BookingInfo>) => void;
    validateBooking: () => { isValid: boolean; errors: string[] };
}

export const useStore = create<AppState>()(
    persist(
        (set, get) => ({
            // Cart Logic
            cartItems: [],
            addToCart: (product) => {
                const { cartItems } = get();
                const existingItem = cartItems.find(item => item.id === product.id);
                if (existingItem) {
                    set({
                        cartItems: cartItems.map(item =>
                            item.id === product.id ? { ...item, quantity: item.quantity + (product.quantity || 1) } : item
                        )
                    });
                } else {
                    set({ cartItems: [...cartItems, { ...product, quantity: product.quantity || 1 }] });
                }
            },
            removeFromCart: (id) => {
                set({ cartItems: get().cartItems.filter(item => item.id !== id) });
            },
            updateQuantity: (id, quantity) => {
                if (quantity < 1) return;
                set({
                    cartItems: get().cartItems.map(item =>
                        item.id === id ? { ...item, quantity } : item
                    )
                });
            },
            clearCart: () => set({ cartItems: [] }),
            getCartTotal: () => {
                return get().cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
            },
            getCartCount: () => {
                return get().cartItems.reduce((count, item) => count + item.quantity, 0);
            },

            // Booking Logic
            bookingInfo: {
                firstName: '',
                lastName: '',
                companyName: '',
                address: '',
                city: '',
                country: '',
                postcode: '',
                mobile: '',
                email: '',
                notes: ''
            },
            setBookingInfo: (info) => set((state) => ({
                bookingInfo: { ...state.bookingInfo, ...info }
            })),
            validateBooking: () => {
                const info = get().bookingInfo;
                const errors: string[] = [];
                
                if (!info.firstName.trim()) errors.push('Tên không được để trống');
                if (!info.lastName.trim()) errors.push('Họ không được để trống');
                if (!info.address.trim()) errors.push('Địa chỉ không được để trống');
                if (!info.city.trim()) errors.push('Thành phố không được để trống');
                if (!info.country.trim()) errors.push('Quốc gia không được để trống');
                if (!info.mobile.trim()) {
                    errors.push('Số điện thoại không được để trống');
                } else if (!/^\d{10,11}$/.test(info.mobile.trim())) {
                    errors.push('Số điện thoại phải từ 10-11 chữ số');
                }
                
                if (!info.email.trim()) {
                    errors.push('Email không được để trống');
                } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(info.email.trim())) {
                    errors.push('Địa chỉ Email không hợp lệ');
                }

                return {
                    isValid: errors.length === 0,
                    errors
                };
            }
        }),
        {
            name: 'fruitables-storage',
        }
    )
);
