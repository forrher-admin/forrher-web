export type AskDestinationType = "today" | "learn" | "tool" | "shop";

export type AskDestination = {
  id: string;
  type: AskDestinationType;
  title: string;
  href: string;
  reason: string;
};

export type AskResult = {
  query: string;
  destinations: AskDestination[];
  source: "gemini" | "fallback";
  disclaimer: string;
};
