import { ComponentProps } from 'react';
import style from './IconCheckbox.module.css';
import { DynamicIcon, IconName } from 'lucide-react/dynamic';
import clsx from 'clsx';

type CheckboxProps = {
   icon: IconName,
   checkedIcon?: IconName,
} & ComponentProps<'input'>;

export const IconCheckbox = ({className, title, checkedIcon, icon, ...props}: CheckboxProps) => {
   return (
      <label title={title} htmlFor={props.id} className={clsx(style['checkbox-container'], className)}>
         <input
            {...props}
            type="checkbox"
            className={style['checkbox']}   
         />
         <DynamicIcon name={icon} className={clsx(
            style['icon'],
            { [style['default']]: !checkedIcon }
         )} />
         {checkedIcon && 
            <DynamicIcon
               name={checkedIcon}
               className={style['checked-icon']}
         />}
      </label>
   )
}