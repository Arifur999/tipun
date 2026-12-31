"use server";

import { attempt } from "@/lib/action";
import { areaService } from "@/services/area.services";
import { acceptAreaSchema, areaSchema, type AcceptAreaInput, type AreaInput } from "@/zod/area.validation";
import { idSchema, type IdInput } from "@/zod/id";

export const askAreaAction = async (order: AreaInput) => attempt(areaSchema, order, areaService.ask);
export const acceptAreaAction = async (offer: AcceptAreaInput) => attempt(acceptAreaSchema, offer, areaService.accept);
export const cancelAreaAction = async (order: IdInput) => attempt(idSchema, order, areaService.cancel);
