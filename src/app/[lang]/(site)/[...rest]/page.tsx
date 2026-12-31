import { notFound } from "next/navigation";

/** Any address that no page answers ends here, so the visitor gets the 404 page in their own language. */
export default function UnknownPage() {
  notFound();
}
