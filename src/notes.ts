type Note = {
  id: number;
  title: string;
  body: string;
};

export const notes: Note[] = [
  { id: 1, title: "Groceries", body: "Bread, olive oil, lemons." },
  { id: 2, title: "Reading list", body: "Three short books for the weekend." },
  { id: 42, title: "The answer", body: "Deep links to this note must load the app." },
];
