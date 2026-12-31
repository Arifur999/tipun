"use server";

import { attempt } from "@/lib/action";
import { adminService } from "@/services/admin.services";
import { pricesSchema, type PricesInput } from "@/zod/admin.validation";

export const savePricesAction = async (form: PricesInput) => attempt(pricesSchema, form, adminService.savePrices);
