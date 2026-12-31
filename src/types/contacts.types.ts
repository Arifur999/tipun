export interface NumberList {
  id: string;
  name: string;
  people: number;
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
  createdAt: string;
}
