import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { setLogoutCallback } from '../api/axios';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        // Restore session from localStorage on app load
        const savedToken = localStorage.getItem('dailoma_token');
        const savedUser = localStorage.getItem('dailoma_user');
        if (savedToken && savedUser) {
            setToken(savedToken);
            setUser(JSON.parse(savedUser));
        }
        setLoading(false);
    }, []);

    const login = (newToken, newUser) => {
        setToken(newToken);
        setUser(newUser);
        localStorage.setItem('dailoma_token', newToken);
        localStorage.setItem('dailoma_user', JSON.stringify(newUser));
    };

    const logout = useCallback(() => {
        setToken(null);
        setUser(null);
        localStorage.removeItem('dailoma_token');
        localStorage.removeItem('dailoma_user');
        navigate('/');
    }, [navigate]);

    // Register logout callback with axios interceptor
    useEffect(() => {
        setLogoutCallback(logout);
    }, [logout]);

    // Listen for storage changes (cross-tab: token removed in another tab)
    // NOTE: 'storage' event does NOT fire for same-tab DevTools changes;
    //       the polling effect below handles that case.
    useEffect(() => {
        const handleStorageChange = (e) => {
            // e.key is null when localStorage.clear() is called
            const affectedKey = e.key === null ||
                e.key === 'dailoma_token' ||
                e.key === 'dailoma_user';

            if (affectedKey) {
                if (!localStorage.getItem('dailoma_token') || !localStorage.getItem('dailoma_user')) {
                    logout();
                }
            }
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, [logout]);

    // Periodically check if token still exists in localStorage
    useEffect(() => {
        const checkToken = () => {
            const currentToken = localStorage.getItem('dailoma_token');
            if (token && !currentToken) {
                setToken(null);
                setUser(null);
                navigate('/');
            }
        };

        const interval = setInterval(checkToken, 1000); // Check every second
        return () => clearInterval(interval);
    }, [token, navigate]);

    const isAdmin = user?.role === 'admin';
    const isLoggedIn = !!token;

    return (
        <AuthContext.Provider value={{ user, token, login, logout, isAdmin, isLoggedIn, loading }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within an AuthProvider');
    return context;
}

export default AuthContext;
