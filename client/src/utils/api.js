import axios from 'axios'
import dayjs from 'dayjs'
import {toast} from 'react-toastify'

const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? "http://localhost:8000/api" : "/api");

export const api = axios.create({
  baseURL: API_BASE_URL,
});

export const getAllProperties = async() => {
  try{
      const response = await api.get("/sites/allsites",{
        timeout: 10 * 1000,
      });

      if(response.status === 400 || response.status === 500){
        throw response.data
      }
      return response.data
  }catch(error){
    toast.error("Something went wrong")
    throw error
  }
};

export const getProperty = async(id) => {
  try{
    const response = await api.get(`/sites/${id}`,{
      timeout: 10 * 1000,
    });

    if(response.status === 400 || response.status === 500){
      throw response.data
    }
    return response.data
  }catch(error){
    toast.error("Something went wrong")
    throw error
}
}

export const createUser = async (email, token) => {
    try{
      await api.post(`/user/register`,{email},{
        headers:{
          Authorization: `Bearer ${token}`,
        }
      });
    }catch(error){
      toast.error("Something went wrong, Please try again")
      throw error;
    }
}

export const bookVisit = async(date, propertyId, email, token) => {
  try{
    await api.post(
      `/user/connectsite/${propertyId}`,
      {
        email,
        id: propertyId,
        date: dayjs(date).format("DD/MM/YYYY")
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        }
      }
    )

  }catch(error){
    toast.error("Something went wrong, Please try again");
    throw error
  }
}

export const removeBooking = async (id, email, token) => {
  try{
    await api.post(
      `/user/cancelBookings/${id}`,
      {
        email,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  }catch(error){
    toast.error("something went wrong, Please try again");
    throw error;
  }
}
  

export const toFav = async(id, email, token) => {
    try{
      await api.post(
        `/user/toFav/${id}`,
        {
          email,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

    }catch(e){
      throw e;
    }
}

export const getAllFav = async (email, token) => {
  if (!email || !token) {
    return [];
  }

  const res = await api.post(
    `/user/allFav`,
    { email },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return Array.isArray(res.data) ? res.data : res.data?.favSites || [];
};


export const getAllBookings = async (email, token) => {
  if(!token || !email) return []
  try{
    const res = await api.post(
      `/user/allBookings`,
      {
        email,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    
    return res.data?.bookedSites || [];

  }catch(error){
    toast.error("something went wrong while fetching bookings");
    throw error;
  }
}

export const createSites = async (data, token) => {
  try {
    const res = await api.post(
      `/sites/create`,
      data, // ✅ Send `data` directly without wrapping in `{ data }`
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json", // ✅ Ensure JSON format
        },
      }
    );
    return res.data; 
  } catch (error) {
    throw error;
  }
};

