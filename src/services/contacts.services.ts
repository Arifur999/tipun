import { httpClient } from "@/lib/httpClient";
import type { AddedPeople, NumberList, Person, SavedList, StoppedNumber } from "@/types/contacts.types";
import type { AddPeopleInput, AddPersonInput, RemovePersonInput, RenameListInput, SaveListInput, StopNumberInput } from "@/zod/contacts.validation";
import type { IdInput } from "@/zod/id";

const listPath = (id: string) => `/contacts/lists/${encodeURIComponent(id)}`;

export const contactsService = {
  lists: (page: number) => httpClient.getPage<NumberList>("/contacts/lists", { page }),
  list: (id: string) => httpClient.get<NumberList>(listPath(id)),
  saveList: (form: SaveListInput) => httpClient.post<SavedList>("/contacts/lists", form),
  renameList: ({ id, name }: RenameListInput) => httpClient.put<undefined>(listPath(id), { name }),
  addPeople: ({ listId, people }: AddPeopleInput) => httpClient.post<AddedPeople>(`${listPath(listId)}/people/many`, { people }),
  deleteList: ({ id }: IdInput) => httpClient.remove(listPath(id)),
  people: (listId: string, page: number, find: string) => httpClient.getPage<Person>(`${listPath(listId)}/people`, { page, find }),
  addPerson: ({ listId, ...person }: AddPersonInput) => httpClient.post<undefined>(`${listPath(listId)}/people`, person),
  removePerson: ({ listId, id }: RemovePersonInput) => httpClient.remove(`${listPath(listId)}/people/${id}`),
  stopped: (page: number) => httpClient.getPage<StoppedNumber>("/contacts/stopped", { page }),
  stopNumber: (form: StopNumberInput) => httpClient.post<undefined>("/contacts/stopped", form),
  allowNumber: ({ id }: IdInput) => httpClient.remove(`/contacts/stopped/${id}`),
};
