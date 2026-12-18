import { useState } from 'react';
import { DoomMaskIcon } from '../ui/DoomMaskIcon';

export function DoomPortrait() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative aspect-[3/4] w-28 sm:w-36 shrink-0 overflow-hidden border-2 border-white bg-codec-void p-0 shadow-[0_0_16px_rgba(34,197,94,0.65),0_0_32px_rgba(16,185,129,0.3)]">
      {!imgFailed ? (
        <img
          src="/assets/doom/drdoom.png"
          alt="Doctor Doom"
          onError={() => setImgFailed(true)}
          className="block h-full w-full object-cover object-top"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <DoomMaskIcon className="h-12 w-12 text-codec-green/80" />
        </div>
      )}
    </div>
  );
}
