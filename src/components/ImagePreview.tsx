import { useState } from "react";
import { Upload } from "lucide-react";
import { boxStyle, type Prediction } from "@/lib/predictions";

export function ImagePreview({preview, predictions}: {
  preview: string | null;
  predictions: Prediction[] | null;
}) {
  const [size, setSize] = useState({width: 0, height: 0});
  if (!preview) return (
    <span className="flex flex-col items-center gap-2 text-slate-300">
      <Upload aria-hidden className="h-10 w-10" />
      <strong>Choose an image</strong>
      <span className="text-sm">PNG or JPEG, up to 5 MB</span>
    </span>
  );
  return (
    <span className="relative block max-w-full overflow-hidden">
      <img src={preview} alt="Selected image" className="block max-h-60 max-w-full"
        onLoad={({currentTarget}) => setSize({width: currentTarget.naturalWidth, height: currentTarget.naturalHeight})}/>
      {size.width > 0 && predictions?.map((p, i) =>
        <span key={i} className="absolute border-2 border-amber-400" style={boxStyle(p, size.width, size.height)} />
      )}
    </span>
  );
}
