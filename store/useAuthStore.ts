import { create } from 'zustand';

interface User {
    id: string;
    name: string;
    phone: string;
    role: 'partner' | 'admin';
    kycStatus: 'verified' | 'pending' | 'rejected';
}

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    login: (phone: string) => Promise<void>;
    verifyOtp: (otp: string) => Promise<void>;
    logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    isAuthenticated: false,
    login: async (phone) => {
        // Mock login API call
        console.log(`Logging in with ${phone}`);
        // In real app, this would trigger OTP
    },
    verifyOtp: async (otp) => {
        // Mock verify API call
        if (otp === '1234') {
            set({
                isAuthenticated: true,
                user: {
                    id: '1',
                    name: 'Srinivasan Ramanujam',
                    phone: '+919876543210',
                    role: 'partner',
                    kycStatus: 'verified'
                }
            });
        } else {
            throw new Error('Invalid OTP');
        }
    },
    logout: () => set({ user: null, isAuthenticated: false }),
}));
