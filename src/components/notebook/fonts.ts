import { Gochi_Hand, Instrument_Serif } from "next/font/google";

// Fonts of the notebook pages. All are free (SIL OFL).
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--nb-serif" });
const hand = Gochi_Hand({ subsets: ["latin"], weight: "400", variable: "--nb-hand" });
export const notebookFonts = `${serif.variable} ${hand.variable}`;
