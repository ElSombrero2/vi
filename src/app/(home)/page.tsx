import clsx from 'clsx';
import style from './home.module.css';
import { Tiles } from './components/Tiles/Tiles';
import { MapWrapper } from './components/Map/Map';
import { District } from '@/types/district';

export const instant = false;

export default async function Home() {
  const url = process.env.NEXT_PUBLIC_API_URL;
  const response = await fetch(`${url}/districts.json`);
  const districts: District[] = await response.json();

  return (
    <div className={clsx('flex justify-end items-end', style['main-content'])}>
      <div className="w-full h-full">
        <MapWrapper districts={districts} />
      </div>
      <Tiles />
    </div>
  );
}
