import { Checkbox } from '@/shared/ui/checkbox';

interface MediaGalleryItemProps {
  previewUrl: string;
  position: number;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function MediaGalleryItem({ previewUrl, position, checked, onChange }: MediaGalleryItemProps) {
  return (
    <li className="overflow-hidden rounded-lg border border-slate-200 focus-within:ring-2 focus-within:ring-blue-600">
      <img
        className="aspect-square w-full bg-slate-100 object-contain"
        src={previewUrl}
        alt=""
        loading="lazy"
      />
      <div className="p-2">
        <Checkbox checked={checked} onChange={onChange}>
          Фото {position}
        </Checkbox>
      </div>
    </li>
  );
}
