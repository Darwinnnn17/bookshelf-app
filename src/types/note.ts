export type Note = {
  id: string;
  content: string;
  bookId: string;
  createdAt: string;
  updatedAt: string;
};

export type CreateNoteInput = {
  content: string;
  bookId: string;
};

export type UpdateNoteInput = {
  content?: string;
};