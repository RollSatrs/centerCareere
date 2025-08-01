import React from 'react';

export function StatsBar() {
  return (
    <div className="flex justify-center gap-16 py-8 text-white font-bold">
      <div className="flex flex-col items-center">
        <span className="text-4xl mb-1">206 811</span>
        <span className="text-lg font-normal">рабочих мест</span>
      </div>
      <div className="flex flex-col items-center">
        <span className="text-4xl mb-1">282 282</span>
        <span className="text-lg font-normal">актуальных резюме</span>
      </div>
      <div className="flex flex-col items-center">
        <span className="text-4xl mb-1">194 668</span>
        <span className="text-lg font-normal">трудоустройств</span>
      </div>
    </div>
  );
}