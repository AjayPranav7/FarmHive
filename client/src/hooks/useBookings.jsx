import React, { useContext, useEffect, useRef } from "react";
import UserDetailContext from "../context/UserDetailContext";
import { useQuery } from "react-query";
import { useAuth0 } from "@auth0/auth0-react";
import { getAllBookings } from "../utils/api";

const useBookings = () => {
  const { userDetails, setUserDetails } = useContext(UserDetailContext);
  const queryRef = useRef();
  const { user } = useAuth0();

  const {
    data = [], // Default to an empty array to avoid "not iterable" errors
    isError,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["allBookings", user?.email], // Include email in the cache key
    queryFn: async () => {
      if (!user?.email || !userDetails?.token) return []; // Avoid unnecessary API calls
      const res = await getAllBookings(user.email, userDetails.token);
      return Array.isArray(res) ? res : []; // Ensure it's always an array
    },
    onSuccess: (data) => {
      setUserDetails((prev) => ({
        ...prev,
        bookings: data ?? [], // Ensure bookings is always an array
      }));
    },
    enabled: !!user?.email && !!userDetails?.token, // Only run if email & token exist
    staleTime: 30000,
  });

  // Store refetch function for later use
  useEffect(() => {
    queryRef.current = refetch;
  }, [refetch]);

  // Refetch when the token changes
  useEffect(() => {
    if (queryRef.current) queryRef.current();
  }, [userDetails?.token]);

  return { data, isError, isLoading, refetch };
};

export default useBookings;
