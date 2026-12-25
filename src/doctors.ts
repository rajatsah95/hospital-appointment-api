import { prisma } from "./lib/prisma.js";
import type { Doctor } from "../generated/prisma/client";

export type CreateDoctorInput = {
  firstName: string;
  lastName: string;
  specialty: string;
  email: string;
  phone?: string | null;
};

export async function createDoctor(data: CreateDoctorInput): Promise<Doctor> {
  return prisma.doctor.create({ data });
}

export async function getDoctor(id: number): Promise<Doctor | null> {
  return prisma.doctor.findUnique({ where: { id } });
}

export async function listDoctorsBySpecialty(
  specialty: string,
): Promise<Doctor[]> {
  return prisma.doctor.findMany({
    where: { specialty: { equals: specialty.trim(), mode: "insensitive" } },
    orderBy: [{ lastName: "asc" }, { firstName: "asc" }],
  });
}

export async function deleteDoctor(id: number): Promise<Doctor> {
  return prisma.doctor.delete({ where: { id } });
}
