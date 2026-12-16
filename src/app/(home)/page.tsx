import clsx from 'clsx';
import style from './home.module.css';
import { Tiles } from './components/Tiles/Tiles';
import { MapWrapper } from './components/Map/Map';

export default function Home() {
  return (
    <div className={clsx('flex justify-end items-end', style['main-content'])}>
      <div className="w-full h-full">
        <MapWrapper />
      </div>
      <Tiles />
    </div>
  );
}
