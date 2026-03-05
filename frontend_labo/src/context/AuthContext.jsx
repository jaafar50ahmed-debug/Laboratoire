import React, { createContext, useState, useContext, useEffect } from 'react';
import { auth } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                const response = await auth.getUser();
                setUser(response.data);
            } catch (error) {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
            }
        }
        setLoading(false);
    };

    const login = async (credentials) => {
        try {
            const response = await auth.login(credentials);
            const { token, user } = response.data;

            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));
            setUser(user);

            return { success: true };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Erreur de connexion'
            };
        }
    };

    /*const register = async (data) => {
        try {
            const response = await auth.register(data);
            return {
                success: true,
                message: response.data.message
            };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Erreur d\'inscription'
            };
        }
    };*/
    const register = async (data) => {
        try {
            const response = await auth.register(data);
            return { success: true, message: response.data.message };
        } catch (error) {
            if (error.response?.status === 422) {
                const firstError = Object.values(error.response.data.errors)[0][0];
                return { success: false, message: firstError };
            }
            return {
                success: false,
                message: error.response?.data?.message || "Erreur d'inscription"
            };
        }
    };

    const logout = async () => {
        try {
            await auth.logout();
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            setUser(null);
        }
    };

    const isAdmin = () => {
        return user?.roles?.some(role => role.name === 'admin') || false;
    };

    const isMember = () => {
        return user?.roles?.some(role => role.name === 'member') || false;
    };

    const value = {
        user,
        login,
        register,
        logout,
        isAdmin,
        isMember,
        loading,
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};