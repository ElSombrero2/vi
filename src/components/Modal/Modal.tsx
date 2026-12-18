'use client';
import Image from "next/image";
import style from "./Modal.module.css";
import { LucideX, MapPin, MoveRight } from "lucide-react";
import clsx from "clsx";
import { images, users } from "./__mock__/mock";

type ModalProps = {
   open?: boolean;
   onClose?: () => void;
   onTransitionStart?: () => void;
   onTransitionEnd?: () => void;
}

export const Modal = ({ open, onClose, onTransitionEnd, onTransitionStart }: ModalProps) => {
   return (
      <dialog
         aria-label="Informative dialog"
         aria-modal={open}
         className={clsx(style['modal'], { [style['close']]: !open })}
         onTransitionStart={onTransitionStart}
         onTransitionEnd={onTransitionEnd}>
         <div className={`${style['card']}`}>
            <div className="flex items-start justify-between">
               <div>
                  <h1 className="text-4xl font-medium w-90">
                     District of <br />
                     Somewhere in Time
                  </h1>
                  <p>
                     Access allowed to {` `}
                     <strong className="text-candy">community</strong>
                  </p>
               </div>
               <button
                  aria-label="Close the dialog"
                  onClick={() => onClose && onClose()}
                  className="hover:text-candy cursor-pointer active:text-pink-800">
                  <LucideX />
               </button>
            </div>
            {images.length && <div className="images flex gap-4 h-65">
               <figure>
                  <Image src={images[0]}
                     alt="image-1"
                     className={style['image']}
                     width={1290}
                     height={720}
                  />
               </figure>
               <div className="w-full flex flex-col gap-4">
                  {images.length > 2 && <div className="flex h-full gap-4">
                     <figure>
                        <Image src={images[2]}
                           alt="image-2"
                           className={style['image']}
                           width={1290}
                           height={720}
                        />
                     </figure>
                     <figure>
                        <Image src={images[3]}
                           alt="image-3"
                           className={style['image']}
                           width={1290}
                           height={720}
                        />
                     </figure>
                  </div>}
                  {images.length > 1 && <figure>
                     <Image src={images[1]}
                        alt="image-4"
                        className={style['image']}
                        width={1290}
                        height={720}
                     />
                  </figure>}
               </div>
            </div>}
            
            <p className="first-letter:float-left first-letter:text-6xl first-letter:font-extrabold first-letter:mr-2 first-letter:text-candy text-justify">
               Vice City Arts Center Metro Station is a station in Vice City. A metro station in Downtown Vice City. 18 public transport stops within 10 units. Not a robbery target.
            </p>
         </div>
         <div className={style['second-card']}>
            <div className={style['pin']}>
               <MapPin />
            </div>
            <div className="flex w-full justify-between">
               <div className="flex flex-col gap-5">
                  <div className="w-full">
                     <h1 className="text-3xl font-medium">Lummox County</h1>
                     <small>Last edited 5min ago</small>
                  </div>
                  <div className="w-full flex">
                     {users.slice(0, 5).map((i) => (
                        <Image key={i}
                           src={i}
                           alt=""
                           className="w-10 h-10 rounded-2xl -mr-3 border-2 border-zinc-200"
                           width={1290}
                           height={720}
                        />
                     ))}
                  </div>
               </div>
               <button aria-label="Edit the current information" className="w-20 bg-night rounded-2xl text-amber-50 flex flex-col justify-center items-center">
                  Edit <br />
                  <MoveRight />
               </button>
            </div>
         </div>
      </dialog>
   )
}