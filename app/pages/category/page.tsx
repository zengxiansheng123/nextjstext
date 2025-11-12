
"use client"
import {addClient,getClient} from "@/lib/cotegory"
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
export default function HomeCategory() {

   const router = useRouter();
 

  const [clientList,setClientList]=useState<any>([])



  const getData=async ()=>{
      let data=await getClient({})
      if(data.length>0){
         setClientList(data)
      }
  }
  useEffect( ()=>{
   getData()
  },[])




  return (
    <div className="w-2/3 mx-auto py-5 rounded-xl h-full ">
        <div className="text-3xl border-b border-black p-5">文章分类</div>
        <div className="mt-10 flex flex-wrap grid gap-x-10 gap-y-2 grid-cols-4 px-5">
          {clientList.map((item:any,index:number)=>
           <div key={index} className="hover:shadow-xl hover:shadow-purple-900   bg-purple-900 px-5 py-5 rounded-xl cursor-pointer" onClick={()=>{
              router.push(`/pages?articletype=${item.catName}`);
           }} >
            <div className="text-2xl text-white">{item.catName}</div>
            <div className="mt-3 text-cyan-400">共<span>{item.num}</span>篇</div>
          </div>
          )}
        </div>
    </div>
  );
}
