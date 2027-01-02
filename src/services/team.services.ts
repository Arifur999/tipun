import "server-only";
import { httpClient } from "@/lib/httpClient";
import type { z } from "@/lib/zod";
import type { Invite, Team } from "@/types/team.types";
import type { IdInput } from "@/zod/id";
import type { allowMemberSchema, inviteSchema, joinSchema } from "@/zod/team.validation";

const memberPath = ({ id }: IdInput) => `/team/members/${id}`;

export const teamService = {
  mine: () => httpClient.get<Team>("/team"),
  invite: (form: z.output<typeof inviteSchema>) => httpClient.post<undefined>("/team/invites", form),
  takeBack: ({ id }: IdInput) => httpClient.remove(`/team/invites/${id}`),
  allow: ({ id, password }: z.output<typeof allowMemberSchema>) => httpClient.post<undefined>(`${memberPath({ id })}/allow`, { password }),
  stop: (member: IdInput) => httpClient.post<undefined>(`${memberPath(member)}/stop`),
  remove: (member: IdInput) => httpClient.remove(memberPath(member)),
  /** For the person with the link, who has no login yet */
  look: (token: string) => httpClient.post<Invite>("/auth/invite", { token }),
  join: (form: z.output<typeof joinSchema>) => httpClient.post<undefined>("/auth/invite/join", form),
};
