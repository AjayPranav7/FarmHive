import asyncHandler from 'express-async-handler'
import { prisma } from '../config/prismaConfig.js'

const isValidObjectId = (id) => /^[0-9a-fA-F]{24}$/.test(id);

export const createUser = asyncHandler(async (req, res) => {
  const { email, name, image } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  const userExists = await prisma.user.findUnique({ where: { email } });
  if (!userExists) {
    const user = await prisma.user.create({
      data: {
        email,
        ...(name !== undefined ? { name } : {}),
        ...(image !== undefined ? { image } : {}),
      },
    });
    return res.status(201).json({
      message: "user registered successfully",
      user,
    });
  }

  return res.status(200).json({ message: "user already registered", user: userExists });
});

//function to connect to site
export const connsite = asyncHandler(async (req, res) => {
  const { email, date } = req.body;
  const { id } = req.params;

  if (!email || !date) {
    return res.status(400).json({ message: "Email and date are required" });
  }
  if (!isValidObjectId(id)) {
    return res.status(400).json({ message: "Invalid site ID" });
  }

  const user = await prisma.user.findUnique({
    where: { email },
    select: { bookedSites: true },
  });

  if (!user) {
    await prisma.user.create({
      data: {
        email,
        bookedSites: [{ id, date }],
      },
    });
    return res.status(200).json({ message: "Your visit is booked successfully" });
  }

  const bookedSites = Array.isArray(user.bookedSites) ? user.bookedSites : [];
  if (bookedSites.some((visit) => visit?.id === id)) {
    return res.status(400).json({ message: "This Site is already booked by you" });
  }

  await prisma.user.update({
    where: { email },
    data: {
      bookedSites: { push: { id, date } },
    },
  });

  return res.status(200).json({ message: "Your visit is booked successfully" });
});

//function to get all bookings
export const getAllBookings = asyncHandler(async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  const bookings = await prisma.user.findUnique({
    where: { email },
    select: { bookedSites: true },
  });

  return res.status(200).json(bookings || { bookedSites: [] });
});

//function to cancel the booking
export const cancelBooking = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const { id } = req.params;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  const user = await prisma.user.findUnique({
    where: { email },
    select: { bookedSites: true },
  });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const bookedSites = Array.isArray(user.bookedSites) ? [...user.bookedSites] : [];
  const index = bookedSites.findIndex((visit) => visit?.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Booking not found" });
  }

  bookedSites.splice(index, 1);
  await prisma.user.update({
    where: { email },
    data: {
      bookedSites,
    },
  });

  return res.status(200).json({ message: "Booking cancelled successfully" });
});

//function to add a site in favorites of a user
export const tofav = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const { rid } = req.params;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }
  if (!isValidObjectId(rid)) {
    return res.status(400).json({ message: "Invalid site ID" });
  }

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    const createdUser = await prisma.user.create({
      data: {
        email,
        favSites: [rid],
      },
    });
    return res.status(200).json({ message: "updated favorites", user: createdUser });
  }

  if (user.favSites.includes(rid)) {
    const updatedUser = await prisma.user.update({
      where: { email },
      data: {
        favSites: {
          set: user.favSites.filter((id) => id !== rid),
        },
      },
    });

    return res.status(200).json({ message: "removed from favorites", user: updatedUser });
  }

  const updatedUser = await prisma.user.update({
    where: { email },
    data: {
      favSites: {
        push: rid,
      },
    },
  });

  return res.status(200).json({ message: "updated favorites", user: updatedUser });
});

//function to get all favorites
export const getAllFavs = asyncHandler(async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  const favSite = await prisma.user.findUnique({
    where: { email },
    select: { favSites: true },
  });

  return res.status(200).json(favSite || { favSites: [] });
});