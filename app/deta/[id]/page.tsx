"use client"
import { useEffect, useState } from 'react'
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
export default function detailPage(params:{id:any}) {
    const router = useRouter();
    const [list,setList]=useState<any>([])

    const getData=async ()=>{
     
    }


    useEffect(()=>{
        getData()
    },[])



  return (
    <div>
            {
            list.length>0? 
             <div className="flex flex-wrap grid gap-x-6 gap-y-4 grid-cols-4 px-5 py-10">
              {list.map((item:any,index:any)=>
               <div className="bg-zinc-300 rounded-sm cursor-pointer p-3 hover:shadow" key={index}>
                <div className="flex justify-between items-center mb-2">
                    <div>{item.title}</div>
                    <div>{item.created_at.slice(0, 10)}</div>
                </div>
                <div >
                    摘要：{item.excerpt}
                </div>
                <div className="overflow-hidden
                                [display:-webkit-box]
                                [-webkit-box-orient:vertical]
                                [-webkit-line-clamp:3] my-2">
                    {item.content}
                </div>
                <div className="bg-blue-400 inline-block p-1 rounded-sm text-white">
                    {item.articletype}
                </div>
               </div>
              )}
             </div>
            :
              <div className="bg-slate-200 relative right-20 mt-20 py-20 flex flex-col justify-center items-center">
                <div className="text-2xl">加载中{params.id}</div>
              </div>
            }
    </div>
  );
}