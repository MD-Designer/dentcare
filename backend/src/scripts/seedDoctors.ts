import mongoose from "mongoose";
import { connectDatabase } from "../config/database.js";
import { DoctorModel } from "../modules/doctors/doctor.model.js";

const doctors = [
  { name: "Dr. Sara Ahmadi", specialty: "Orthodontist", rating: 4.9 },
  { name: "Dr. Ali Karimi", specialty: "Endodontist", rating: 4.8 },
  { name: "Dr. Neda Hosseini", specialty: "General Dentist", rating: 4.7 },
  { name: "Dr. Reza Mohammadi", specialty: "Pediatric Dentist", rating: 4.6 },
  { name: "Dr. Maryam Rahimi", specialty: "Periodontist", rating: 4.8 },
];

const seed = async () => {
  await connectDatabase();
  await DoctorModel.deleteMany({});
  await DoctorModel.insertMany(doctors);
  console.log(`Seeded ${doctors.length} doctors`);
  await mongoose.disconnect();
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});