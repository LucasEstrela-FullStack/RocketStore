import { Header } from "@/components/Header";
import { ReactNode } from "react";

export default function Store({ children}: { children: ReactNode}) {
  return(
    <div className="mx-auto grid min-h-screen w-full max-w[1600px] grid-rows-[min-content_max-content] gap-5 px-8">
        <Header />
        {children}
    </div>
  );
}