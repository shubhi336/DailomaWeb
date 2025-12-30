import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import LoginPage from "../../public/pages/login";
import SignUpPage from "../../public/pages/signup";
import LandingPage from '../user/pages/landing';
import AboutUsPage from "../user/pages/about";
import HelpPage from "../user/pages/help";
import CaterersPage from "../user/pages/Caterers";
import VenuesPage from "../user/pages/Venues";
import DecoratorsPage from "../user/pages/Decorators";
import CarRentersPage from "../user/pages/Car_renters";
import ProfilePage from "../user/pages/ProfilePage";
import BookedVenuesPage from "../user/pages/Bookedvenuespage";
import BookedCaterersPage from "../user/pages/Bookedcaterrerspage";
import BookedDecoratorsPage from "../user/pages/Bookeddecoratorspage";
import BookedCarsPage from "../user/pages/Bookedcarspage";

// Admin imports
import AdminLoginPage from "../admin/pages/AdminLogin";
import AdminDashboard from "../admin/pages/AdminDashboard";
import AdminBookedCaterers from "../admin/pages/AdminBookedCaterers";
import AdminBookedVenues from "../admin/pages/AdminBookedVenues";
import AdminBookedDecorators from "../admin/pages/AdminBookedDecorators";
import AdminBookedCars from "../admin/pages/AdminBookedCars";
import AdminHelpRequests from "../admin/pages/AdminHelpRequests";

// Protected route component
// Double guard: React state AND a live localStorage read.
// This closes the brief window between manual token deletion and the
// 1-second polling cycle that updates React state.
function ProtectedRoute({ children }) {
	const { isLoggedIn, loading } = useAuth();
	const tokenInStorage = !!localStorage.getItem('dailoma_token');
	if (loading) return <div className="min-h-screen flex items-center justify-center bg-[#0d1b3e] text-white text-xl">Loading...</div>;
	if (!isLoggedIn || !tokenInStorage) return <Navigate to="/" replace />;
	return children;
}

// Admin-only protected route
function AdminRoute({ children }) {
	const { isAdmin, isLoggedIn, loading } = useAuth();
	const tokenInStorage = !!localStorage.getItem('dailoma_token');
	if (loading) return <div className="min-h-screen flex items-center justify-center bg-[#0d1b3e] text-white text-xl">Loading...</div>;
	if (!isLoggedIn || !isAdmin || !tokenInStorage) return <Navigate to="/admin" replace />;
	return children;
}

const AppRoutes = () => {
	return (
		<Routes>
			{/* Public routes */}
			<Route path="/" element={<LoginPage />} />
			<Route path="/signup" element={<SignUpPage />} />

			{/* User protected routes */}
			<Route path="/landing" element={<ProtectedRoute><LandingPage /></ProtectedRoute>} />
			<Route path="/landing/about" element={<ProtectedRoute><AboutUsPage /></ProtectedRoute>} />
			<Route path="/landing/help" element={<ProtectedRoute><HelpPage /></ProtectedRoute>} />
			<Route path="/landing/Caterers" element={<ProtectedRoute><CaterersPage /></ProtectedRoute>} />
			<Route path="/landing/Venues" element={<ProtectedRoute><VenuesPage /></ProtectedRoute>} />
			<Route path="/landing/Decorators" element={<ProtectedRoute><DecoratorsPage /></ProtectedRoute>} />
			<Route path="/landing/car" element={<ProtectedRoute><CarRentersPage /></ProtectedRoute>} />
			<Route path="/landing/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
			<Route path="/landing/booked-venues" element={<ProtectedRoute><BookedVenuesPage /></ProtectedRoute>} />
			<Route path="/landing/booked-caterers" element={<ProtectedRoute><BookedCaterersPage /></ProtectedRoute>} />
			<Route path="/landing/booked-decorators" element={<ProtectedRoute><BookedDecoratorsPage /></ProtectedRoute>} />
			<Route path="/landing/booked-cars" element={<ProtectedRoute><BookedCarsPage /></ProtectedRoute>} />

			{/* Admin routes */}
			<Route path="/admin" element={<AdminLoginPage />} />
			<Route path="/admin/dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
			<Route path="/admin/booked-caterers" element={<AdminRoute><AdminBookedCaterers /></AdminRoute>} />
			<Route path="/admin/booked-venues" element={<AdminRoute><AdminBookedVenues /></AdminRoute>} />
			<Route path="/admin/booked-decorators" element={<AdminRoute><AdminBookedDecorators /></AdminRoute>} />
			<Route path="/admin/booked-cars" element={<AdminRoute><AdminBookedCars /></AdminRoute>} />
			<Route path="/admin/help-requests" element={<AdminRoute><AdminHelpRequests /></AdminRoute>} />
		</Routes>
	);
};

export default AppRoutes;
