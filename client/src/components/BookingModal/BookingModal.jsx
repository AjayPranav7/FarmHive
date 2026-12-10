import React, { useContext, useState } from "react";
import {Modal, Button} from '@mantine/core';
import {DatePicker} from '@mantine/dates'
import { useMutation } from "react-query";
import UserDetailContext from '../../context/UserDetailContext.js';
import { bookVisit } from "../../utils/api.js";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import useAuthCheck from "../../hooks/useAuthCheck.jsx";


const BookingModal = ({opened, setOpened, email, propertyId}) => {
  
  const [value, setValue] = useState(null);
  const {setUserDetails} = useContext(UserDetailContext)
  const { ensureToken } = useAuthCheck();

  const handleBookingSuccess = () => {
    toast.success("you have booked your visit",{
      position: "bottom-right"
    });
    setUserDetails((prev)=> ({
        ...prev,
        bookings:[
          ...prev.bookings,
          {
            id: propertyId, date: dayjs(value).format('DD/MM/YYYY')
          }
        ]
    }))
  };

  const {mutate, isLoading} = useMutation({
    mutationFn: async ()=> {
      const activeToken = await ensureToken();
      return bookVisit(value, propertyId, email, activeToken);
    },
    onSuccess: ()=> handleBookingSuccess(),
    onError: (error) => toast.error(error?.response?.data?.message || error?.message || "Booking failed"),
    onSettled: ()=> setOpened(false)
  });
  
  return(
    <Modal
    opened={opened}
    onClose={() => setOpened(false)}
    title="Select your date of visit"
    centered
    >
      <div className="flexColCenter" style={{gap:"1rem"}}>
          <DatePicker value={value} onChange={setValue} minDate={new Date()}/>
          <Button disabled={!value || isLoading} onClick={()=> mutate()}>
              Take a Visit
          </Button>
      </div>

    </Modal>
  )
};

export default BookingModal;