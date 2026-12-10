import React, { useContext, useEffect, useState } from "react";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import { Outlet } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import UserDetailContext from "../../context/UserDetailContext";
import { useMutation } from "react-query";
import { createUser } from "../../utils/api";
import useFavourites from "../../hooks/useFavourites";
import useBookings from "../../hooks/useBookings";

const Layout = () => {

  useFavourites()
  useBookings()

  const { isAuthenticated, isLoading, user, getAccessTokenSilently, loginWithRedirect } = useAuth0();
  const { setUserDetails } = useContext(UserDetailContext);
  const [tokenFetched, setTokenFetched] = useState(false); // Prevent multiple token fetches
  const audience = import.meta.env.VITE_AUTH0_AUDIENCE || "http://localhost:8000";

  const { mutate } = useMutation({
    mutationKey: [user?.email],
    mutationFn: async (token) => {
      if (user?.email) {
        return createUser(user.email, token);
      }
    },
    onError: (error) => {
      console.error("Error creating user:", error);
    },
  });

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      setTokenFetched(false);
      setUserDetails((prev) => ({ ...prev, email: null, token: null }));
      localStorage.removeItem("access_token");
      return;
    }

    const getTokenAndRegister = async () => {
      try {
        if (tokenFetched || isLoading || !isAuthenticated) return;

        if (!user?.email) {
          return;
        }

        const token = await getAccessTokenSilently({
          authorizationParams: {
            audience,
            scope: "openid profile email",
          },
        });

        localStorage.setItem("access_token", token);
        setUserDetails((prev) => ({ ...prev, email: user.email, token }));
        mutate(token);
        setTokenFetched(true);
      } catch (error) {
        console.error("❌ Error fetching access token:", error);

        if (error.error === "login_required" || error.error === "consent_required") {
          loginWithRedirect({
            authorizationParams: {
              audience,
              scope: "openid profile email",
            },
          });
        }
      }
    };

    if (isAuthenticated && !isLoading && !tokenFetched) {
      getTokenAndRegister();
    }
  }, [isAuthenticated, isLoading, user, getAccessTokenSilently, loginWithRedirect, mutate, setUserDetails, tokenFetched, audience]);

  return (
    <>
      <div style={{ background: "var(--black)", overflow: "hidden" }}>
        <Header />
        <Outlet />
      </div>
      <Footer />
    </>
  );
};

export default Layout;
