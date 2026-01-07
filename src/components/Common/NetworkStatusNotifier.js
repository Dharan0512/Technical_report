import React, { useEffect } from 'react';
import { toast } from 'react-toastify';

const NetworkStatusNotifier = () => {
  useEffect(() => {
    // Handler for going online
    const handleOnline = () => {
      toast.dismiss(); // Dismiss any existing toasts
      toast.success("🟢 You are back online!", {
        position: "top-right",
        autoClose: 3000, // Notification disappears after 3 seconds
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme:"colored"
      });
    };

    // Handler for going offline
    const handleOffline = () => {
      toast.error("🔴 You are offline!", {
        position: "top-right",
        autoClose: false, // Notification stays until user is back online
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme:"colored"
      });
    };

    // Adding event listeners
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Check initial network status
    if (!navigator.onLine) {
      handleOffline();
    }

    // Cleanup event listeners on component unmount
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return null; // This component doesn't render anything
};

export default NetworkStatusNotifier;
