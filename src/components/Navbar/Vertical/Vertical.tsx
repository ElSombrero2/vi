"use client";
import { Car, Compass, Crosshair, Gem, LucideApple, LucideCar, LucideDices, LucideHotel, LucidePackageQuestionMark, Store } from "lucide-react"
import style from './Vertical.module.css';
import clsx from "clsx";
import { MouseEvent, useRef, useState } from "react";

const Items = [
   {
      id: 'ACTIVITIES_EXPLORATION',
      icon: (size: number) => <Compass size={size} />
   },
   {
      id: 'CRIME_WEAPONS',
      icon: (size: number) =>  <Crosshair size={size} />
   },
   {
      id: 'COLLECTIBLES',
      icon: (size: number) =>  <Gem size={size} />
   },
   {
      id: 'SHOPS_FOOD_LEISURE',
      icon: (size: number) => <Store size={size} />
   },
   {
      id: 'TRANSPORT_VEHICLES',
      icon: (size: number) => <Car size={size} />
   },
]

export const VerticalNavbar = () => {
   const cursor = useRef<HTMLDivElement>(null);
   const buttons = useRef<Map<string, HTMLButtonElement | null>>(new Map());

   const _onClick = (e: MouseEvent) => {
      const element = cursor.current;
      const first = buttons.current.get('ACTIVITIES_EXPLORATION');

      if (element) {
         const init = first!.getBoundingClientRect();
         const target = e.currentTarget.getBoundingClientRect();
         
         const translation = target.top - init.top;
          element.style.transform = `translateY(${translation}px)`;
      }
   } 

   return (
      <nav className={clsx('image global-rounded flex flex-col gap-4', style['down-menu'])}>
         <div className={clsx(style['menu'], 'dark-bg')}>
            <div ref={cursor} className={style['cursor']}></div>
            {Items.map((item) => (
               <button onClick={_onClick}
                  ref={e => {buttons.current.set(item.id, e)}}
                  key={item.id}
                  className={style.item}>
                  {item.icon(25)}
               </button>
            ))}
         </div>
         <button className="w-full h-20 rounded-2xl rounded-bl-3xl bg-[url(/bmc.jpg)] bg-contain cursor-pointer hover:opacity-90" style={{
            filter: 'hue-rotate(280deg)'
         }}>
         </button>
      </nav>
   )
}