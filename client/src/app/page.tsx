import TextField from "@/components/atoms/TextField";
import { MainMenu } from "@/components/organisms/MainMenu";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-y-4">
      <h1 className="text-7xl">Riches Run</h1>

      {/*// TODO: username textfield */}
      <TextField />

      <MainMenu />
    </div>
  );
}
