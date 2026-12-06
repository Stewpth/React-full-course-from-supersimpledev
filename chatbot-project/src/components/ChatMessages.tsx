import ChatMessage from "./ChatMessage";
import useAutoScroll from "../hooks/useAutoScroll";

import type { ChatMessageType } from "../types";

import "./ChatMessages.css";

type ChatMessagesProps = {
  chatMessages: ChatMessageType[];
};

export default function ChatMessages({ chatMessages }: ChatMessagesProps) {
  const chatMessagesRef = useAutoScroll(chatMessages);

  return (
    <div className="chat-messages-container" ref={chatMessagesRef}>
      {chatMessages.map((chatMessage) => {
        return (
          <ChatMessage
            message={chatMessage.message}
            sender={chatMessage.sender}
            id={chatMessage.id}
            key={chatMessage.id}
          />
        );
      })}
    </div>
  );
}
