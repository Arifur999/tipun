/** Someone who works in this account, next to the owner */
export interface Member {
  id: string;
  name: string;
  phone: string;
  /** Start campaigns, order by area and so on */
  maySend: boolean;
  joinedAt: string;
}

/** Who has a link and did not use it yet */
export interface Invited {
  id: string;
  name: string;
  phone: string;
  maySend: boolean;
  endsAt: string;
}

export interface Team {
  members: Member[];
  invites: Invited[];
  /** How many people fit in, invites included */
  max: number;
}

/** What someone sees who opened the link in the SMS */
export interface Invite {
  business: string;
  name: string;
  /** For example 017•••••678 */
  phone: string;
}
