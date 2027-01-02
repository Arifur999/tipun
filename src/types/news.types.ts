interface Words {
  title: string;
  text: string;
}

/** Something we tell every customer */
export interface News {
  id: string;
  bn: Words;
  /** Null when there are only Bangla words */
  en: Words | null;
  createdAt: string;
}

/** What a Super Admin sees of it */
export interface NewsDetail extends News {
  /** Null while it stays until someone ends it */
  endsAt: string | null;
  /** Null when it does not go out by mail */
  mail: { sent: number; isDone: boolean } | null;
}
