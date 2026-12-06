export type ChatMessageType = {
  sender: "user" | "bot";
  message: string | React.JSX.Element;
  id: string;
};
