import clsx from 'clsx';
import style from './Tiles.module.css';
import { Tile } from '../Tile/Tile';
import { Info } from '../Info/Info';

export const Tiles = () => {
   return (
      <div className={clsx('image global-tiles', style['tiles'])}>
         <div className={style['tile-group']}>
            <Tile className="dark-bg">
               <Info title="Population" dark>5,000</Info>
            </Tile>
            <Tile className="bg-pink-500">
               <Info title="Vacancy rate" dark>12%</Info>
            </Tile>
         </div>
         <div className={style['tile-group']}>
            <Tile className="bg-zinc-300">
               <Info title="Transportation">Good</Info>
            </Tile>
            <Tile className="dark-bg">
               <Info title="Land use" dark>80%</Info>
            </Tile>
         </div>
      </div>
   )
}