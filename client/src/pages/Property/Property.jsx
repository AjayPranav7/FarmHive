import React, { useContext, useState } from "react";
import { useMutation, useQuery } from 'react-query'
import { useLocation } from 'react-router-dom'
import { getProperty, removeBooking } from "../../utils/api";
import { PuffLoader } from "react-spinners"
import { AiFillHeart } from "react-icons/ai";
import { FaBolt } from "react-icons/fa";
import { BsHouseFill } from "react-icons/bs";
import { IoIosWater } from "react-icons/io";
import { MdLocationPin } from "react-icons/md";
import { GiFarmTractor } from "react-icons/gi";
import { GiFarmer } from "react-icons/gi";
import { GiPiggyBank } from "react-icons/gi";

import './Property.css'
import Map from "../../components/Map/Map";
import useAuthCheck from "../../hooks/useAuthCheck";
import { useAuth0 } from "@auth0/auth0-react";
import BookingModal from "../../components/BookingModal/BookingModal";
import UserDetailContext from "../../context/UserDetailContext.js";
import { Button } from "@mantine/core";
import { toast } from "react-toastify";
import Heart from "../../components/Heart/Heart.jsx";
import emailjs from "@emailjs/browser";

const Property = () => {
  
  
  
  

  const sendEmail = (e) => {
    e.preventDefault()
    alert("Land Owner Will Reach You!")
    emailjs.send('service_9bqvwqr','template_ynvbb7a',emailParams,'W5Sl_wk3nrCMG-TR8')
  }
  const { pathname } = useLocation();
  const id = pathname.split("/").slice(-1)[0];
  const { data, isLoading, isError } = useQuery(["site", id], () => getProperty(id));
  const emailParams = {
    owner_email: data?.userEmail,
    farmer_email: "ajaypranavcs@gmail.com", //farmer login
    land_name: data?.title,
    land_size: data?.landsize,
    land_type: data?.landtype,
    profit: 100 - data?.profitpercentage,
  }
  const [modalOpened, setModalOpened] = useState(false);
  const { validateLogin, ensureToken } = useAuthCheck();
  const { user } = useAuth0();

  const {userDetails : {bookings}, setUserDetails} = useContext(UserDetailContext)

  const {mutate: cancelBooking, isLoading: cancelling} = useMutation({
    mutationFn: async ()=> {
      const activeToken = await ensureToken();
      return removeBooking(id, user?.email, activeToken);
    },
    onSuccess: ()=> {
      setUserDetails((prev)=>({
        ...prev,
        bookings: prev.bookings.filter((booking)=> booking?.id !== id)
      }))

      toast.success("Booking Cancelled", {position:'bottom-right'});
    }
  })

  if (isLoading) {
    return (
      <div className="wrapper">
        <div className="flexCenter paddings">
          <PuffLoader />
        </div>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="wrapper">
        <div className="flexCenter paddings">
          <span>Error while fetching property details</span>
        </div>
      </div>
    )
  }

  return (
    <div className="wrapper">
      <div className="flexColStart paddings innerWidth property-container">

        {/*like */}
        <div className="like">
          <Heart id={id}/>
        </div>

        {/*image */}
        <img
          src={data?.image}
          alt="home image"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/r1.png";
          }}
        />

        <div className="flexCenter property-details">

          {/*left */}
          <div className="flexColStart left">

            {/*head*/}
            <div className="flexStart head">
              <span className="primaryText">{data?.title}</span>
              <span className="orangeText" style={{ fontSize: '1.5rem' }}>{(data?.landsize) / 100} Acres</span>
            </div>

            {/*facilities*/}
            <div className="flexStart facilities">

              {/*electricity*/}
              <div className="flexStart facility">
                <FaBolt size={20} color="#1F3E72" />
                <span>Electricity {data?.facilities?.electricity === "Yes" ? '✔': '✖'} </span>
              </div>
              {/*farmhouse*/}
              <div className="flexStart facility">
                <BsHouseFill size={20} color="#1F3E72" />
                <span>FarmHouse {data?.facilities?.farmhouse === "Yes" ? '✔': '✖'} </span>
              </div>
              {/*waterpumps*/}
              <div className="flexStart facility">
                <IoIosWater size={20} color="#1F3E72" />
                <span>{data?.facilities?.waterpump} WaterPumps</span>
              </div>
            
              {/*landtype*/}
              <div className="flexStart facility">
                  <GiFarmTractor size={20} color="#1F3E72" />
                  <span>{data?.landtype}</span>
              </div>

              {/*profitpercentage*/}
              <div className="flexStart facility">
                  <GiPiggyBank size={20} color="#1F3E72" />
                  <span>{data?.profitpercentage}% Profit </span>
              </div>

              {/*contracttime*/}
              <div className="flexStart facility">
                  <GiFarmer size={20} color="#1F3E72" />
                  <span>{data?.contracttime} Years</span>
              </div>


            </div>

            {/*description*/}
            <span className="flexStart facilities" style={{ textAlign: "justify" }}>
              {data?.description}
            </span>

            {/*address*/}
            <div className="flexStart" style={{ gap: "1rem" }}>
              <MdLocationPin size={25} />
              <span className="secondaryText">
                {data?.address}{", "}
                {data?.city}{", "}
                {data?.country}
              </span>
            </div>

            {/*booking button*/}
            {
              bookings?.map((booking)=>booking.id).includes(id) ? (
                <>
              <Button variant="outline" w={"100%"} color="red" onClick={()=>cancelBooking()} disabled={cancelling}>
                <span>Cancel Booking</span>
              </Button>
                <span>
                  Your visit already booked for date {bookings?.find((booking)=>booking?.id === id)?.date}
                  
                </span>
                <Button onClick={sendEmail} style={{alignItems:"center"}}> Send Interest</Button>
              </>
              ) : (
              <button className="button"
              onClick={() => {
                validateLogin() && setModalOpened(true)
                
              }}
            >
              Visit The Site
            </button>
            )}

            <BookingModal
              opened={modalOpened}
              setOpened={setModalOpened}
              propertyId={id}
              email={user?.email}
            />

          </div>

          {/*right */}
          <div className="map">
            <Map address={data?.address} city={data?.city} />
          </div>

        </div>
      </div>
    </div>
  )
};

export default Property;
