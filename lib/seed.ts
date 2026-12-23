import { connectDB, isMongoConfigured } from "@/lib/db";
import { hashPassword } from "@/lib/auth";
import {
  DEFAULT_DOCTORS,
  DEFAULT_SETTINGS,
  DEFAULT_TREATMENTS,
} from "@/lib/defaults";
import { Admin } from "@/models/Admin";
import { Doctor } from "@/models/Doctor";
import { Treatment } from "@/models/Treatment";
import { WebsiteSettings } from "@/models/WebsiteSettings";

let seedPromise: Promise<void> | null = null;

export async function ensureInitialDataSeeded(): Promise<void> {
  if (!isMongoConfigured()) return;
  if (seedPromise) return seedPromise;

  seedPromise = (async () => {
    try {
      await connectDB();

      const settingsExists = await WebsiteSettings.exists({ key: "default" });
      if (!settingsExists) {
        await WebsiteSettings.create(DEFAULT_SETTINGS);
      }

      const treatmentCount = await Treatment.countDocuments();
      if (treatmentCount === 0) {
        await Treatment.insertMany(DEFAULT_TREATMENTS, { ordered: false }).catch(
          () => undefined
        );
      }

      const doctorCount = await Doctor.countDocuments();
      if (doctorCount === 0) {
        await Doctor.insertMany(DEFAULT_DOCTORS, { ordered: false }).catch(
          () => undefined
        );
      }

      const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
      const adminPassword = process.env.ADMIN_PASSWORD?.trim();
      const adminCount = await Admin.countDocuments();
      if (adminCount === 0 && adminEmail && adminPassword && adminPassword.length >= 8) {
        const passwordHash = await hashPassword(adminPassword);
        await Admin.create({
          email: adminEmail,
          name: process.env.ADMIN_NAME?.trim() || "Clinic Administrator",
          passwordHash,
          role: "admin",
        });
      }
    } catch (err) {
      console.error("[Seed] Error ensuring initial data:", err);
      seedPromise = null;
    }
  })();

  return seedPromise;
}
