/**
 * One double page of the pop-up book for each project: its paper, and the place of the real text (x, y, width, height)
 * in the 1200 x 640 view. `on` is the piece in book-scenes.tsx that holds the text, so both move together.
 * `view` is the x that a phone shows first, because the picture is wider than the screen.
 */
export type Page = {
  color: string;
  paper: string;
  ink: string;
  link: string;
  text: [number, number, number, number];
  wide?: boolean;
  on: number;
  view: number;
};

export const PAGES: Record<string, Page> = {
  parakh: {
    color: "#ffb20f",
    paper: "#fbeed0",
    ink: "#161616",
    link: "#b30f64",
    text: [74, 124, 330, 400],
    view: 770,
    on: 2,
  },
  "agent-fleet": {
    color: "#c9a6ff",
    paper: "#1e1a38",
    ink: "#eeeae3",
    link: "#c9a6ff",
    text: [652, 328, 486, 286],
    view: 330,
    on: 6,
  },
  "outreach-agent": {
    color: "#ee7f93",
    paper: "#f7dfe0",
    ink: "#2b1a1e",
    link: "#a3203f",
    text: [432, 44, 336, 350],
    view: 600,
    on: 3,
  },
  apix: {
    color: "#7db4ff",
    paper: "#bfe0f4",
    ink: "#12263c",
    link: "#1b4f8a",
    text: [128, 480, 700, 120],
    wide: true,
    view: 400,
    on: 5,
  },
  samiksha: {
    color: "#9cc28d",
    paper: "#d9e6cf",
    ink: "#1a2a1f",
    link: "#245c3a",
    text: [800, 138, 320, 440],
    view: 396,
    on: 5,
  },
  "waffle-da": {
    color: "#f0a35e",
    paper: "#3a2016",
    ink: "#fbead0",
    link: "#ffc27a",
    text: [350, 170, 370, 340],
    view: 980,
    on: 3,
  },
};
