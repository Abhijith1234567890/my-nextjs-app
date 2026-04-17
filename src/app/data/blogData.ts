export interface Blog {
  id: string;
  title: string;
  content: string;
}

export const blogs: Blog[] = [
  { id: "1", title: "First Post", content: "This is first blog" },
  { id: "2", title: "Second Post", content: "This is second blog" },
  { id: "3", title: "Third Post", content: "This is third blog" },
];
