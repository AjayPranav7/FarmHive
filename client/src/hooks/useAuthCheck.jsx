import { useContext } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { toast } from 'react-toastify';
import UserDetailContext from '../context/UserDetailContext';

const useAuthCheck = () => {
  const { isAuthenticated, getAccessTokenSilently, loginWithRedirect } = useAuth0();
  const { userDetails, setUserDetails } = useContext(UserDetailContext);
  const audience = import.meta.env.VITE_AUTH0_AUDIENCE || "http://localhost:8000";

  const validateLogin = () => {
    if (!isAuthenticated) {
      toast.error("you must be logged in", { position: "bottom-right" });
      return false;
    }
    return true;
  };

  const ensureToken = async () => {
    if (userDetails?.token) return userDetails.token;
    try {
      const token = await getAccessTokenSilently({
        authorizationParams: {
          audience,
          scope: "openid profile email",
        },
      });
      if (token) {
        localStorage.setItem("access_token", token);
        setUserDetails((prev) => ({ ...prev, token }));
      }
      return token;
    } catch (error) {
      if (error?.error === "login_required" || error?.error === "consent_required") {
        await loginWithRedirect({
          authorizationParams: {
            audience,
            scope: "openid profile email",
          },
        });
      }
      throw error;
    }
  };

  return { validateLogin, ensureToken };
};

export default useAuthCheck;