import { Welcome } from "modules/navigation/components/Welcome/Welcome";
import { Suspense } from "react";

export default function ChatBotPage() {
  return (
    <Suspense>
      <Welcome/>
    </Suspense>
  );
}
