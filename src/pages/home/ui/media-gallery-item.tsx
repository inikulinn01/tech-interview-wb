import { Checkbox } from '@/shared/ui/checkbox';

import type { MediaGalleryItemProps } from '../types';

/**
 * Показывает фотографию с чекбоксом на всю площадь карточки.
 * @param props Превью и состояние выбора фотографии.
 */
export function MediaGalleryItem({ previewUrl, position, checked, onChange }: MediaGalleryItemProps) {
  return (
    <li className="relative overflow-hidden rounded-lg has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-slate-700">
      <img
        className="block aspect-[3/4] w-full bg-slate-100 object-cover"
        src={previewUrl}
        alt=""
        loading="lazy"
      />
      <Checkbox
        className={`absolute inset-0 rounded-lg border-2 p-2! ${checked ? 'border-[color:var(--ant-color-primary,#cb11ab)]' : 'border-transparent'}`}
        iconClassName="origin-top-left scale-150 self-start!"
        checked={checked}
        onChange={onChange}
      >
        <span className="sr-only">Фото {position}</span>
      </Checkbox>
    </li>
  );
}
