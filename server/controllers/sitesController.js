import asyncHandler from 'express-async-handler'
import { prisma } from '../config/prismaConfig.js'

const isValidObjectId = (id) => /^[0-9a-fA-F]{24}$/.test(id);

export const createSites = asyncHandler(async (req, res) => {
  const {
    title, description, contracttime, landsize, country, address,
    city, image, landtype, profitpercentage, facilities, userEmail,
  } = req.body;

  if (
    !title || !description || !country || !address ||
    !city || !image || !landtype || !userEmail
  ) {
    return res.status(400).json({ message: "All required site fields must be provided" });
  }

  const parsedContractTime = Number(contracttime);
  const parsedLandSize = Number(landsize);
  const parsedProfitPercentage = Number(profitpercentage);

  if (
    !Number.isFinite(parsedContractTime) ||
    !Number.isFinite(parsedLandSize) ||
    !Number.isFinite(parsedProfitPercentage)
  ) {
    return res.status(400).json({ message: "Contract time, land size, and profit percentage must be valid numbers" });
  }

  try {
    const sites = await prisma.sites.create({
      data: {
        title,
        description,
        contracttime: Math.trunc(parsedContractTime),
        landsize: Math.trunc(parsedLandSize),
        country,
        address,
        city,
        image,
        landtype,
        profitpercentage: Math.trunc(parsedProfitPercentage),
        facilities: facilities || {},
        owner: {
          connectOrCreate: {
            where: { email: userEmail },
            create: { email: userEmail },
          },
        },
      },
    });

    return res.status(201).json({ message: "Site created Successfully", sites });
  } catch (err) {
    if (err.code === "P2002") {
      return res.status(409).json({ message: "A site with this address already exists" });
    }
    throw err;
  }
});

// Function to get all Sites
export const getAllSites = asyncHandler(async (req, res) => {
  const sites = await prisma.sites.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
  return res.status(200).json(sites);
});

// Function to get a specific Site
export const getSite = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!isValidObjectId(id)) {
    return res.status(400).json({ message: "Invalid site ID" });
  }

  const site = await prisma.sites.findUnique({
    where: { id },
  });

  if (!site) {
    return res.status(404).json({ message: "Site not found" });
  }

  return res.status(200).json(site);
});
