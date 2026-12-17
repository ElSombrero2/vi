import clsx from 'clsx';
import style from './Tile.module.css';
import { ReactNode } from 'react';

type TileProps = {
   className?: string;
   children?: ReactNode,
}

export const Tile = ({className, children}: TileProps) => {
   return (
      <div className={clsx(style['tile'], className)}>
         {children}
      </div>
   )
}