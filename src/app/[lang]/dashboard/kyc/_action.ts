"use server";

import { attempt, fieldsOf } from "@/lib/action";
import { kycService } from "@/services/kyc.services";
import { identitySchema, kycFileSchema, kycStepSchema, papersSchema, type IdentityInput, type KycStepInput, type PapersInput } from "@/zod/kyc.validation";

/** A file travels only inside FormData */
export const saveFileAction = async (form: FormData) => attempt(kycFileSchema, fieldsOf(form), kycService.saveFile);
export const submitIdentityAction = async (form: IdentityInput) => attempt(identitySchema, form, kycService.submitIdentity);
export const submitPapersAction = async (form: PapersInput) => attempt(papersSchema, form, kycService.submitPapers);
export const takeBackAction = async (form: KycStepInput) => attempt(kycStepSchema, form, kycService.takeBack);
