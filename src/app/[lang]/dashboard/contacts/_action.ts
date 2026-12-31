"use server";

import { attempt } from "@/lib/action";
import { contactsService } from "@/services/contacts.services";
import {
  addPersonSchema,
  removePersonSchema,
  saveListSchema,
  stopNumberSchema,
  type AddPersonInput,
  type RemovePersonInput,
  type SaveListInput,
  type StopNumberInput,
} from "@/zod/contacts.validation";
import { idSchema, type IdInput } from "@/zod/id";

export const saveListAction = async (form: SaveListInput) => attempt(saveListSchema, form, contactsService.saveList);
export const deleteListAction = async (form: IdInput) => attempt(idSchema, form, contactsService.deleteList);
export const addPersonAction = async (form: AddPersonInput) => attempt(addPersonSchema, form, contactsService.addPerson);
export const removePersonAction = async (form: RemovePersonInput) => attempt(removePersonSchema, form, contactsService.removePerson);
export const stopNumberAction = async (form: StopNumberInput) => attempt(stopNumberSchema, form, contactsService.stopNumber);
export const allowNumberAction = async (form: IdInput) => attempt(idSchema, form, contactsService.allowNumber);
