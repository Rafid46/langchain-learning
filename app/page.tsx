import { ChatInterface } from "./components/ChatInterface";
import "./globals.css";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background">
      <ChatInterface />
    </div>
  );
}
