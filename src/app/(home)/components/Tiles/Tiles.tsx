import clsx from 'clsx';
import style from './Tiles.module.css';
import { Tile } from '../Tile/Tile';
import { Info } from '../Info/Info';

export const Tiles = () => {
   return (
      <div className={clsx('image global-rounded', style['tiles'])}>
         <div className={style['tile-group']}>
            <Tile className="dark-bg rounded-xl">
               <Info title="Area" dark>Vice City</Info>
            </Tile>
            <Tile className="bg-candy rounded-xl">
               <Info title="Location" dark>
                  48° N, 2° E
               </Info>
            </Tile>
         </div>
         <div className={style['tile-group']}>
            <Tile className="bg-zinc-200 rounded-xl">
               <Info title="Type">Food</Info>
            </Tile>
            <Tile className="dark-bg rounded-xl rounded-br-4xl">
               <Info title="Region" dark>Gellhorn</Info>
            </Tile>
         </div>
      </div>
   )
}