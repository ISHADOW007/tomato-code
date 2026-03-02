import { ObjectId } from "mongodb";
import TryCatch from "../middlewares/trycatch.js";
import {
  getRestaurantCollection,
  getRiderCollection,
} from "../util/collection.js";

export const getPendingRestaurant = TryCatch(async (req, res) => {
  console.log("Fetching pending restaurants...");
  const restaurants = await (await getRestaurantCollection())
    .find({ isVerified: false })
    .toArray();

  res.json({
    count: restaurants.length,
    restaurants,
  });
});

export const getPendingRiders = TryCatch(async (req, res) => {
  const riders = await (await getRiderCollection())
    .find({ isVerified: false })
    .toArray();

  res.json({
    count: riders.length,
    riders,
  });
});

export const verifyRestaurant = TryCatch(async (req, res) => {
  const { id } = req.params;

  if (typeof id !== "string") {
    return res.status(400).json({
      message: "invalid restaurant id",
    });
  }

  if (!ObjectId.isValid(id)) {
    return res.status(400).json({
      message: "Invalid object id",
    });
  }

  const result = await (
    await getRestaurantCollection()
  ).updateOne(
    { _id: new ObjectId(id) },
    {
      $set: {
        isVerified: true,
        updatedAt: new Date(),
      },
    }
  );

  if (result.matchedCount === 0) {
    return res.status(404).json({
      message: "Restaurant not found",
    });
  }

  res.json({
    message: "Restaurant verified successfully",
  });
});

export const verifyRider = TryCatch(async (req, res) => {
  const { id } = req.params;

  if (typeof id !== "string") {
    return res.status(400).json({
      message: "invalid rider id",
    });
  }

  if (!ObjectId.isValid(id)) {
    return res.status(400).json({
      message: "Invalid object id",
    });
  }

  const result = await (
    await getRiderCollection()
  ).updateOne(
    { _id: new ObjectId(id) },
    {
      $set: {
        isVerified: true,
        updatedAt: new Date(),
      },
    }
  );

  if (result.matchedCount === 0) {
    return res.status(404).json({
      message: "rider not found",
    });
  }

  res.json({
    message: "rider verified successfully",
  });
});





// GET /api/v1/admin/rider?status=pending
export const getRiders = TryCatch(async (req, res) => {
  const { status } = req.query;

  console.log("Query params:", status);

  const collection = await getRiderCollection();

  const riders = await collection
    .find(status ? { status: String(status) } : {})
    .toArray();

  res.status(200).json({
    success: true,
    riders,
  });
});

// PUT approve restaurant


 export const approveRestaurant = TryCatch(async (req, res) => {
   try {
    const id = String(req.params.id); // ✅ force string
 console.log("Approving restaurant with ID:", id);
    const collection = await getRestaurantCollection();

    const result = await collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: { status: "approved" } }
    );

  

    res.json({
      success: true,
      result,
       message: "Restaurant approved",
    });
   } catch (error) {
     console.error(error);
    res.status(500).json({ success: false });
   }
 });

// GET /api/v1/admin/restaurant?status=pending
export const getRestaurants = TryCatch(async (req, res) => {
  try {
    const { status } = req.query;
    

    const collection = await getRestaurantCollection();

    const restaurants = await collection
      .find(status ? { status } : {})
      .toArray();

    res.status(200).json({ success: true, restaurants });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    res.status(500).json({ success: false, message });
  }
});







// PUT reject restaurant
export const rejectRestaurant = TryCatch(async (req, res) => {
  try {

    const { status } = req.query;
     const id = String(req.params.id);
     console.log("Rejecting restaurant with ID:", id);

    const collection = await getRestaurantCollection();

    await collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: { status: "rejected" } }
    );

    res.json({ success: true, message: "Restaurant rejected" });
  } catch (error) {
    res.status(500).json({ success: false });
  }
});



// PUT approve rider
export const approveRider = TryCatch(async (req, res) => {
  try {
    
    const id = String(req.params.id); // ✅ force string
     const collection = await getRiderCollection();
    await collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: { status: "approved" } }
    );

    res.json({ success: true, message: "Rider approved" });
  } catch (error) {
    res.status(500).json({ success: false });
  }
});




// PUT reject rider
export const rejectRider = TryCatch(async (req, res) => {
  try {

    const id = String(req.params.id); // ✅ force string
    const collection = await getRiderCollection();
    await collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: { status: "rejected" } }
    );

    res.json({ success: true, message: "Rider rejected" });
  } catch (error) {
    res.status(500).json({ success: false });
  }
});


























