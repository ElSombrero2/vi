import { Filter, Map, Search} from 'lucide-react';
import style from './Horizontal.module.css';
import clsx from 'clsx';
import { IconCheckbox } from '@/components/Forms/Checkboxes/Icons/IconCheckbox';

export const HorizontalNavbar = () => {
   return (
      <div className={`image ${style['top-menu']} global-rounded`}>
         <nav
            aria-label="Filter navigation" 
            className="w-full flex justify-between h-full gap-8 dark-bg p-2 rounded-2xl rounded-tr-4xl text-zinc-200">
            <div className={clsx(style['group'], 'border-r-2 border-zinc-200/30 pr-8 w-[70%]')}>
               <IconCheckbox
                  aria-label="Show or hide favorites on the map"      
                  id="show-favorite"
                  title="Show only favorites"
                  icon="heart"
                  className={style['item']}
               />
               <IconCheckbox
                  aria-label="Show or hide legends on the map"   
                  id="show-legends"
                  title="don't show labels"
                  icon="eye"
                  checkedIcon="eye-off" 
                  className={style['item']}
               />
            </div>
            <div className={clsx(style['group'], 'w-full')}>
               <button className={style['item']} aria-label="Open filter dialog">
                  <Filter />
               </button>
               <button className={style['item']} aria-label="Open map filter dialog">
                  <Map />
               </button>
               <button className={style['item']} aria-label="Trigger search input">
                  <Search />
               </button>
            </div>
         </nav>
      </div>
   )
}