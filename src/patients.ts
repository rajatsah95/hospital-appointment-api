import { prisma } from "./lib/prisma.js";
import type { Patient, Prisma } from "../generated/prisma/client";

export type CreatePatientInput = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  dateOfBirth?: Date | null;
};

export async function createPatient(data: CreatePatientInput): Promise<Patient> {
  return prisma.patient.create({ data });
}

export async function getPatient(id: number): Promise<Patient | null> {
  return prisma.patient.findUnique({ where: { id } });
}

export async function searchPatients(searchTerm: string): Promise<Patient[]> {
  const term = searchTerm.trim();
  if (!term) return [];

  return prisma.patient.findMany({
    where: {
      OR: [
        { firstName: { contains: term, mode: "insensitive" } },
        { lastName: { contains: term, mode: "insensitive" } },
        { email: { contains: term, mode: "insensitive" } },
        { phone: { contains: term } },
      ],
    },
    orderBy: [{ lastName: "asc" }, { firstName: "asc" }],
  });
}

export async function updatePatientPhone(
  id: number,
  phone: string | null,
): Promise<Patient> {
  return prisma.patient.update({
    where: { id },
    data: { phone },
  });
}

export async function deletePatient(id: number): Promise<Patient> {
  return prisma.patient.delete({ where: { id } });
}
