import React, { useState } from 'react';

export function ButtonHendlers({setProfile}){
    return(
        <div className="flex gap-4 mb-6">
            <button 
              className="border py-2 px-2 rounded-2xl w-30"
              onClick={() => setProfile(true)}
            >
              Профиль
            </button>
            <button 
              className="border py-2 px-2 rounded-2xl w-30"
              onClick={() => setProfile(false)}
            >
              Резюме
            </button>
    </div>
    )
}