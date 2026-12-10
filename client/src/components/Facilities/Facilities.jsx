import { useAuth0 } from "@auth0/auth0-react";
import { Box, Button, Group, NumberInput, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import React, { useContext } from "react";
import UserDetailContext from "../../context/UserDetailContext";
import useProperties from '../../hooks/useProperties';
import { toast } from "react-toastify";
import { createSites } from "../../utils/api";
import { useMutation } from "react-query";
import useAuthCheck from "../../hooks/useAuthCheck";

const Facilities = ({ prevStep, propertyDetails, setPropertyDetails, setOpened, setActiveStep }) => {
  const form = useForm({
    initialValues: {
      waterpump: propertyDetails?.facilities?.waterpump || 0,
      profitpercentage: propertyDetails?.profitpercentage || 0,
      contracttime: propertyDetails?.contracttime || 0,
      electricity: propertyDetails?.facilities?.electricity || "",
      farmhouse: propertyDetails?.facilities?.farmhouse || "",
      landtype: propertyDetails?.landtype || "",
    },
    validate: {
      waterpump: (value) => (value < 1 ? "Must have at least one water pump" : null),
    },
  });

  const { waterpump, electricity, farmhouse, contracttime, profitpercentage, landtype } = form.values;

  const handleSubmit = () => {
    const { hasErrors } = form.validate();
    if (!hasErrors) {
      setPropertyDetails((prev) => ({
        ...prev,
        contracttime,
        profitpercentage,
        landtype,
        facilities: {
          waterpump,
          electricity,
          farmhouse,

        },
      }));
      mutate()
    }
  };


  //---------Upload Logic---------
  const { user } = useAuth0()
  const { ensureToken } = useAuthCheck();

  const { refetch: refetchProperties } = useProperties();

  const { mutate, isLoading } = useMutation({
    mutationFn: async () => {
      const activeToken = await ensureToken();
      return createSites({
        ...propertyDetails,
        contracttime,
        profitpercentage,
        landtype,
        facilities: {
          waterpump,
          electricity,
          farmhouse,
        },
        userEmail: user?.email,
      }, activeToken);
    },
    onError: (error) =>
      toast.error(error?.response?.data?.message || error?.message || "Failed to add site", {
        position: "bottom-right",
      }),
    onSuccess: () => {
      toast.success("Added Successfully", { position: "bottom-right" });
      setPropertyDetails({
        title: "",
        description: "",
        landsize: 0,
        profitpercentage: 0,
        landtype: "",
        contracttime: 0,
        country: "",
        city: "",
        address: "",
        image: null,
        facilities: {
          waterpump: 0,
          electricity: "",
          farmhouse: "",
        },
        userEmail: user?.email,
      });
      setOpened(false);
      setActiveStep(0);
      refetchProperties();
    },
  });


  return (
    <Box maw="30%" mx="auto" my="sm">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <NumberInput
          withAsterisk
          label="No of Water Pumps"
          min={0}
          {...form.getInputProps("waterpump")}
        />

        <TextInput
          withAsterisk
          label="Electricity"
          placeholder="Yes/No"
          {...form.getInputProps("electricity")}
        />

        <TextInput
          withAsterisk
          label="FarmHouse"
          placeholder="Yes/No"
          {...form.getInputProps("farmhouse")}
        />

        <NumberInput
          withAsterisk
          label="Profit Percentage %"
          min={10}
          {...form.getInputProps("profitpercentage")}
        />

        <NumberInput
          withAsterisk
          label="Period of Contract"
          placeholder="Years"
          min={1}
          {...form.getInputProps("contracttime")}
        />

        <TextInput
          withAsterisk
          label="Land Type"
          placeholder="Nanjai/Punjai"
          {...form.getInputProps("landtype")}
        />

        <Group position="center" mt="xl">
          <Button variant="default" onClick={prevStep}>
            Back
          </Button>
          <Button type="submit" color="green" disabled={isLoading}>
            {isLoading ? "Submitting" : "Add Property"}
          </Button>
        </Group>
      </form>
    </Box>
  );
};

export default Facilities;
