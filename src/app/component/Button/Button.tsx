'use client';
import { RefreshCcw } from "lucide-react"
import { MouseEvent } from "react";

export const Button = () => {
   const onClick = (e: MouseEvent<HTMLButtonElement, globalThis.MouseEvent>) => {
      e.currentTarget.firstElementChild!.animate([
         { transform: 'rotate(-360deg)' },
      ], { duration: 200 })
   }

   return (
      <button aria-label="Reset the map" onClick={onClick} className="w-full h-14 bg-zinc-200 hover:bg-zinc-300 transition-[background] cursor-pointer active:bg-zinc-400 rounded-2xl flex items-center justify-center">
         <RefreshCcw size={25} />
      </button>
   )
}