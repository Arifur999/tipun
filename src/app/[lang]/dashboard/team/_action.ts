"use server";

import { attempt } from "@/lib/action";
import { teamService } from "@/services/team.services";
import { idSchema, type IdInput } from "@/zod/id";
import { allowMemberSchema, inviteSchema, type AllowMemberInput, type InviteInput } from "@/zod/team.validation";

export const inviteAction = async (form: InviteInput) => attempt(inviteSchema, form, teamService.invite);
export const takeBackInviteAction = async (invite: IdInput) => attempt(idSchema, invite, teamService.takeBack);
export const allowMemberAction = async (form: AllowMemberInput) => attempt(allowMemberSchema, form, teamService.allow);
export const stopMemberAction = async (member: IdInput) => attempt(idSchema, member, teamService.stop);
export const removeMemberAction = async (member: IdInput) => attempt(idSchema, member, teamService.remove);
