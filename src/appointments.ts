import { prisma } from "./lib/prisma.js";
import type { Appointment, Prisma } from "../generated/prisma/client";

export type BookAppointmentInput = {
  patientId: number;
  doctorId: number;
  appointmentDate: Date;
  appointmentTime: Date;
  reason?: string | null;
};

export async function bookAppointment(data: BookAppointmentInput) {
  return prisma.appointment.create({
    data: {
      appointmentDate: data.appointmentDate,
      appointmentTime: data.appointmentTime,
      reason: data.reason,
      Patient: { connect: { id: data.patientId } },
      Doctor: { connect: { id: data.doctorId } },
    },
    include: {
      Patient: true,
      Doctor: true,
    },
  });
}

export async function getAppointmentFull(id: number) {
  return prisma.appointment.findUnique({
    where: { id },
    include: {
      Patient: true,
      Doctor: true,
    },
  });
}

export async function getDoctorUpcomingAppointments(
  doctorId: number,
  fromDate: Date = new Date(),
) {
  return prisma.appointment.findMany({
    where: {
      doctorId,
      appointmentDate: { gte: new Date(fromDate.toISOString().slice(0, 10)) },
      status: { in: ["scheduled", "confirmed"] },
    },
    include: {
      Patient: true,
      Doctor: true,
    },
    orderBy: [{ appointmentDate: "asc" }, { appointmentTime: "asc" }],
  });
}

export async function setAppointmentStatus(
  id: number,
  status: string,
): Promise<Appointment> {
  return prisma.appointment.update({
    where: { id },
    data: { status },
  });
}

export async function cancelAllPatientAppointments(
  patientId: number,
): Promise<Prisma.BatchPayload> {
  return prisma.appointment.updateMany({
    where: {
      patientId,
      status: { in: ["scheduled", "confirmed"] },
    },
    data: { status: "cancelled" },
  });
}

export async function deleteAppointment(id: number): Promise<Appointment> {
  return prisma.appointment.delete({ where: { id } });
}
