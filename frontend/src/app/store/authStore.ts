import { create } from 'zustand';
export interface CurrentUser { id:string; email:string; fullName:string; roles:string[]; permissions:string[]; }
interface AuthState { currentUser?:CurrentUser; accessToken?:string; isAuthenticated:boolean; isInitialized:boolean; setSession:(token:string,user:CurrentUser)=>void; clearSession:()=>void; setInitialized:(value:boolean)=>void; }
export const useAuthStore=create<AuthState>((set)=>({isAuthenticated:false,isInitialized:false,setSession:(accessToken,currentUser)=>{sessionStorage.setItem('toeic_access_token',accessToken);set({accessToken,currentUser,isAuthenticated:true});},clearSession:()=>{sessionStorage.removeItem('toeic_access_token');set({accessToken:undefined,currentUser:undefined,isAuthenticated:false});},setInitialized:(isInitialized)=>set({isInitialized})}));
export const getAccessToken=()=>useAuthStore.getState().accessToken ?? sessionStorage.getItem('toeic_access_token');
