import { prisma } from "./lib/prisma.js";
import {
  createPatient,
  getPatient,
  searchPatients,
  updatePatientPhone,
  deletePatient,
} from "./patients.js";
import {
  createDoctor,
  getDoctor,
  listDoctorsBySpecialty,
  deleteDoctor,
} from "./doctors.js";
import {
  bookAppointment,
  getAppointmentFull,
  getDoctorUpcomingAppointments,
  setAppointmentStatus,
  cancelAllPatientAppointments,
  deleteAppointment,
} from "./appointments.js";

async function main(): Promise<void> {
  const stamp = Date.now();

  const patient = await createPatient({
    firstName: "Test",
    lastName: "Patient",
    email: `test.patient.${stamp}@example.test`,
    phone: "9111111111",
  });
  console.log("createPatient:", patient.id);

  console.log("getPatient:", (await getPatient(patient.id))?.email);
  console.log("searchPatients:", (await searchPatients("Test")).length);

  const updatedPatient = await updatePatientPhone(patient.id, "9222222222");
  console.log("updatePatientPhone:", updatedPatient.phone);

  const doctor = await createDoctor({
    firstName: "Test",
    lastName: "Doctor",
    specialty: "General Medicine",
    email: `test.doctor.${stamp}@hospital.test`,
  });
  console.log("createDoctor:", doctor.id);

  console.log("getDoctor:", (await getDoctor(doctor.id))?.email);
  console.log(
    "listDoctorsBySpecialty:",
    (await listDoctorsBySpecialty("General Medicine")).length,
  );

  const future = new Date();
  future.setDate(future.getDate() + 1);
  const appointmentDate = new Date(
    `${future.toISOString().slice(0, 10)}T00:00:00.000Z`,
  );

  const appointment = await bookAppointment({
    patientId: patient.id,
    doctorId: doctor.id,
    appointmentDate,
    appointmentTime: new Date("1970-01-01T10:00:00.000Z"),
    reason: "CRUD test appointment",
  });
  console.log("bookAppointment:", appointment.id, appointment.Patient.email);

  console.log(
    "getAppointmentFull:",
    (await getAppointmentFull(appointment.id))?.Doctor.specialty,
  );

  console.log(
    "getDoctorUpcomingAppointments:",
    (await getDoctorUpcomingAppointments(doctor.id, new Date("2000-01-01"))).length,
  );

  console.log(
    "setAppointmentStatus:",
    (await setAppointmentStatus(appointment.id, "confirmed")).status,
  );

  console.log(
    "cancelAllPatientAppointments:",
    (await cancelAllPatientAppointments(patient.id)).count,
  );

  console.log("deleteAppointment:", (await deleteAppointment(appointment.id)).id);
  console.log("deleteDoctor:", (await deleteDoctor(doctor.id)).id);
  console.log("deletePatient:", (await deletePatient(patient.id)).id);
  console.log("All CRUD function checks completed.");
}

main()
  .catch((error: unknown) => {
    console.error("Test failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
