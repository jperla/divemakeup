export type Item = { t: string; d: string };

export interface HeroTaskCopy {
  label: string;
  windowTitle: string;
  rows: [string, string, string];
  action: string;
  done: string;
}

export interface DiveCopy {
  hero: {
    title: string;
    rubyTarget?: string;
    rubyNote?: string;
    titleAccent: string;
    sub: string;
    download: string;
    github: string;
    meta: string;
    points: [string, string, string];
    tasks: [HeroTaskCopy, HeroTaskCopy, HeroTaskCopy];
  };
  map: { title: string; sub: string; groups: { name: string; items: Item[] }[] };
  ways: { title: string; sub: string; doTitle: string; doBody: string; showTitle: string; showBody: string };
  island: { title: string; sub: string; states: [Item, Item, Item, Item, Item] };
  safety: {
    title: string;
    sub: string;
    modes: [string, string, string, string];
    modeDesc: [string, string, string, string];
    actions: [string, string, string, string];
    go: string;
    ask: string;
    no: string;
    floor: string;
  };
  models: { title: string; sub: string; points: Item[] };
  privacy: { title: string; sub: string; points: Item[] };
  extend: { title: string; sub: string; skills: Item; skillsLink: string; mcp: Item; replay: Item };
}
