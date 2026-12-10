import React, { useContext, useEffect, useRef } from "react";
import UserDetailContext from "../context/UserDetailContext";
import { useQuery } from "react-query";
import { useAuth0 } from "@auth0/auth0-react";
import { getAllFav } from "../utils/api";

const useFavourites = () => {
  const { userDetails, setUserDetails } = useContext(UserDetailContext);
  const queryRef = useRef();
  const { user } = useAuth0();
  const favourites = userDetails?.favourites || [];

  // Load favourites from localStorage on mount
  useEffect(() => {
    try {
      const storedFavourites = localStorage.getItem("favourites");

      // Check if localStorage contains valid JSON
      const parsedFavourites =
        storedFavourites && storedFavourites !== "undefined"
          ? JSON.parse(storedFavourites)
          : [];

      console.log("Loaded favourites from localStorage:", parsedFavourites);
      setUserDetails((prev) => ({ ...prev, favourites: parsedFavourites }));
    } catch (error) {
      console.error("Error parsing favourites from localStorage:", error);
      setUserDetails((prev) => ({ ...prev, favourites: [] })); // Default to empty array
    }
  }, []);

  // Fetch favourites from API
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: "allFavourites",
    queryFn: () => getAllFav(user?.email, userDetails?.token),
    onSuccess: (data) => {
      const safeData = Array.isArray(data) ? data : data?.favSites || [];
      console.log("Fetched favourites from API:", safeData);

      // Update both local state and localStorage
      setUserDetails((prev) => ({ ...prev, favourites: safeData }));
      localStorage.setItem("favourites", JSON.stringify(safeData));
    },
    enabled: !!user?.email && !!userDetails?.token, // Ensure user email & token are available
    staleTime: 30000,
  });

  queryRef.current = refetch;

  useEffect(() => {
    if (queryRef.current) {
      queryRef.current();
    }
  }, [userDetails?.token]);

  return { data, isError, isLoading, refetch };
};

export default useFavourites;
