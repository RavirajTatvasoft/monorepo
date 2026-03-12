import { Button } from "@monorepo/ui";
import { getInitials } from "@monorepo/utils";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Button text="Click me" />
      <div>{getInitials("John Doe")}</div>
    </div>
  );
}
