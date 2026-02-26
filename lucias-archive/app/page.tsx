import Image from "next/image";
import Dropdown from "./components/Dropdown";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background font-saira dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center gap-20 py-32 px-18 bg-foreground dark:bg-black sm:items-start">
        <Image
          src="/CircleLogo.svg"
          alt="Picture of me"
          width={200}
          height={200}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-saira leading-10 tracking-tight text-black dark:text-zinc-50">
            Lucia Acevedo
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Welcome to my website! Checkout the {" "}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-saira text-zinc-950 dark:text-zinc-50"
            >
              dropdown menu
            </a>{" "}
            in the upper right to browse my {" "}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-saira text-zinc-950 dark:text-zinc-50"
            >
              project portfolio and blog
            </a>{" "}
            .
          </p>
        </div>
      </main>
    </div>
  );
}
