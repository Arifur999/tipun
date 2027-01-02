"use server";

import { attempt } from "@/lib/action";
import { authService } from "@/services/auth.services";
import { newsService } from "@/services/news.services";
import { nothingSchema } from "@/zod/auth.validation";
import { idSchema, type IdInput } from "@/zod/id";

export const logoutAction = async () => attempt(nothingSchema, undefined, authService.logout);

export const resendConfirmMailAction = async () => attempt(nothingSchema, undefined, authService.resendConfirmMail);

export const closeNewsAction = async (news: IdInput) => attempt(idSchema, news, newsService.close);
