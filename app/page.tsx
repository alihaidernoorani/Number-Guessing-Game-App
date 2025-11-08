import NumberGuessing from "./components/number-guessing";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <NumberGuessing />
    </div>
  );
}
