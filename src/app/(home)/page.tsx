import clsx from 'clsx';
import style from './home.module.css';
import { Tiles } from './components/Tiles/Tiles';
import { MapWrapper } from './components/Map/Wrapper';
import { Zones } from '@/types/zone';
import { Client } from '@/services/http/http';

export const instant = false;

export default async function Home() {
  const response = await Client.get<Zones>('/zones');

  return (
    <div className={clsx('flex justify-end items-end', style['main-content'])}>
      <div className="w-full h-full">
        <MapWrapper
          zones={await response.json()}
        />
      </div>
      <Tiles />
    </div>
  );
}
