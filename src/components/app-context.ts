'use client';
import { createContext, useContext } from 'react';
export type AppContextValue = { mode:'light'|'dark'; setMode:(v:'light'|'dark')=>void; role:string; setRole:(v:string)=>void };
export const AppContext = createContext<AppContextValue>({ mode:'light', setMode:()=>{}, role:'مدیریت مرکزی', setRole:()=>{} });
export const useApp = () => useContext(AppContext);
