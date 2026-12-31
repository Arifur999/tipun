export interface NumberList {
  id: string;
  name: string;
  people: number;
  /** When the last campaign with it started, or will start */
  usedAt: string | null;
  createdAt: string;
}

export interface SavedList {
  id: string;
  people: number;
}

export interface Person {
  id: string;
  name: string | null;
  phone: string;
  /** Asked to stop, so no campaign reaches them */
  stopped: boolean;
}

export interface StoppedNumber {
  id: string;
  phone: string;
  /** They pressed "stop" on the page behind a link, so only they can undo it */
  byThemself: boolean;
  createdAt: string;
}
