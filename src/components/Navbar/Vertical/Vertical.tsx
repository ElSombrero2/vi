"use client";
import { Car, Compass, Crosshair, Gem, Store } from "lucide-react"
import style from './Vertical.module.css';
import clsx from "clsx";
import { MouseEvent, useRef, useState } from "react";

const Items = [
   {
      id: 'ACTIVITIES_EXPLORATION',
      icon: (size: number) => <Compass size={size} />,
      label: "Activities and exploration",
   },
   {
      id: 'CRIME_WEAPONS',
      icon: (size: number) =>  <Crosshair size={size} />,
      label: "Crime and Weapons",
   },
   {
      id: 'COLLECTIBLES',
      icon: (size: number) =>  <Gem size={size} />,
      label: "Collectibles",
   },
   {
      id: 'SHOPS_FOOD_LEISURE',
      icon: (size: number) => <Store size={size} />,
      label: "Shops, food and leisure",
   },
   {
      id: 'TRANSPORT_VEHICLES',
      icon: (size: number) => <Car size={size} />,
      label: "Transport and vehicles",
   },
]

export const VerticalNavbar = () => {
   const cursor = useRef<HTMLDivElement>(null);
   const buttons = useRef<Map<string, HTMLButtonElement | null>>(new Map());
   const [currentId, setCurrentId] = useState(Items[0].id);

   const _onClick = (e: MouseEvent, id: string) => {
      const element = cursor.current;
      const first = buttons.current.get('ACTIVITIES_EXPLORATION');

      if (element) {
         const init = first!.getBoundingClientRect();
         const target = e.currentTarget.getBoundingClientRect();
         
         const translation = target.top - init.top;
          element.style.transform = `translateY(${translation}px)`;
      }
      setCurrentId(id);
   } 

   return (
      <nav
         aria-label="Categories navigation"
         className={clsx('image global-rounded flex flex-col gap-4', style['down-menu'])}>
         <div className={clsx(style['menu'], 'dark-bg')}>
            <div ref={cursor} className={style['cursor']}></div>
            {Items.map((item) => (
               <button onClick={(e) => _onClick(e, item.id)}
                  aria-label={item.label}
                  title={item.label}
                  ref={e => {buttons.current.set(item.id, e)}}
                  key={item.id}
                  className={clsx({'text-zinc-200': currentId !== item.id }, style.item, { 'text-night': currentId === item.id })}>
                  {item.icon(25)}
               </button>
            ))}
         </div>
         <button
            aria-label="Buy me a coffee redirect" 
            className="w-full h-20 rounded-2xl rounded-bl-3xl bg-[url(/bmc.jpg)] bg-contain cursor-pointer hover:opacity-90" style={{
            filter: 'hue-rotate(280deg)'
         }}>
         </button>
      </nav>
   )
}