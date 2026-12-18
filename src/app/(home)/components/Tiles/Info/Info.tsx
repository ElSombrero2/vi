import clsx from "clsx";
import { ReactElement, ReactNode } from "react";

type InfoProps = {
   title: string;
   children?: ReactNode;
   dark?: boolean;
}

export const Info = ({title, children, dark}: InfoProps) => {
   return (
      <div className={clsx('text-night', {'text-white': dark }, 'pt-15 pl-8')}>
         <h1 className="text-xl font-medium">{title}</h1>
         <p className="text-4xl font-extrabold">
            {children}
         </p>
      </div>
   )
}