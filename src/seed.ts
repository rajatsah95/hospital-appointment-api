import { prisma } from "./lib/prisma.js";

async function main(): Promise<void> {
  await prisma.appointment.deleteMany();
  await prisma.patient.deleteMany();
  await prisma.doctor.deleteMany();

  const doctorA = await prisma.doctor.create({
    data: {
      firstName: "Ananya",
      lastName: "Rao",
      specialty: "Cardiology",
      email: "ananya.rao@hospital.test",
      phone: "9000000001",
    },
  });

  const doctorB = await prisma.doctor.create({
    data: {
      firstName: "Vikram",
      lastName: "Shah",
      specialty: "Neurology",
      email: "vikram.shah@hospital.test",
      phone: "9000000002",
    },
  });

  const patientA = await prisma.patient.create({
    data: {
      firstName: "Meera",
      lastName: "Nair",
      email: "meera.nair@example.test",
      phone: "9880000001",
      dateOfBirth: new Date("1995-04-12T00:00:00.000Z"),
    },
  });

  const patientB = await prisma.patient.create({
    data: {
      firstName: "Arjun",
      lastName: "Menon",
      email: "arjun.menon@example.test",
      phone: "9880000002",
      dateOfBirth: new Date("1988-09-23T00:00:00.000Z"),
    },
  });

  const appointmentDate = new Date();
  appointmentDate.setDate(appointmentDate.getDate() + 3);
  const dateOnly = new Date(`${appointmentDate.toISOString().slice(0, 10)}T00:00:00.000Z`);

  await prisma.appointment.createMany({
    data: [
      {
        patientId: patientA.id,
        doctorId: doctorA.id,
        appointmentDate: dateOnly,
        appointmentTime: new Date("1970-01-01T09:30:00.000Z"),
        reason: "Routine heart check-up",
        status: "scheduled",
      },
      {
        patientId: patientB.id,
        doctorId: doctorB.id,
        appointmentDate: dateOnly,
        appointmentTime: new Date("1970-01-01T11:00:00.000Z"),
        reason: "Headache consultation",
        status: "confirmed",
      },
    ],
  });

  console.log("Seed completed: 2 doctors, 2 patients, 2 appointments.");
}

main()
  .catch((error: unknown) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
