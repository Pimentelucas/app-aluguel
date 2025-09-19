import { Request, Response } from "express";
import { prisma } from "../prisma";
import bcrypt from "bcryptjs";
import { AuthRequest } from "../middleware/authMiddleware";

export async function getMe(req: AuthRequest, res: Response) {
  const id = req.userId!;
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) return res.status(404).json({ error: "User not found" });
  const safeUser = { ...user, password: undefined };
  res.json({ user: safeUser });
}

export async function updateMe(req: AuthRequest, res: Response) {
  const id = req.userId!;
  const { name, location, avatarUrl, password } = req.body;
  const data: any = {};
  if (name) data.name = name;
  if (location) data.location = location;
  if (avatarUrl) data.avatarUrl = avatarUrl;
  if (password) {
    if (password.length < 8) return res.status(400).json({ error: "Password too short" });
    data.password = await bcrypt.hash(password, 10);
  }
  const user = await prisma.user.update({ where: { id }, data });
  const safeUser = { ...user, password: undefined };
  res.json({ user: safeUser });
}

export async function deleteMe(req: AuthRequest, res: Response) {
  const id = req.userId!;
  await prisma.user.delete({ where: { id } });
  res.status(204).send();
}

export async function listUsers(req: Request, res: Response) {
  const users = await prisma.user.findMany({ select: { id: true, name: true, email: true, avatarUrl: true, location: true, condoCode: true } });
  res.json({ users });
}
