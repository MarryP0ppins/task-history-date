export type SectionType = {
  title: string;
  events: SectionEventType[];
};

export type SectionEventType = {
  year: number;
  text: string;
};
