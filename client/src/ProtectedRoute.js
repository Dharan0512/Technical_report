// Import necessary modules from react-router-dom
import { Route, Redirect } from 'react-router-dom';

// Check if the user is authenticated (you can implement this logic based on your authentication system)
const isAuthenticated = () => {
  // Example: Check if a user is logged in by verifying the presence of an authentication token
  return localStorage.getItem('authToken') !== null;
};

// Create a component for a protected route
const ProtectedRoute = ({ component: Component, ...rest }) => {
  return (
     <Route
      {...rest}
      element={isAuthenticated() ? <Element /> : <Navigate to="/login" replace />}
    />
  );
};

export default ProtectedRoute;
