"use client"
import {getCategoryDetail} from '@/lib/addNews'
import { use } from 'react';
import { useEffect, useState } from 'react'
import DOMPurify from "dompurify"


export default function Detail({params}:{params:Promise<{id:string | number}>}){
    const {id} = use(params)
    const [detail,setDetail]=useState<any>({})
    const getDetail=async ()=>{
       let data =await getCategoryDetail(id)
       setDetail(data)
    }
    useEffect(()=>{
       getDetail()
    },[])

    return (
        <div className="h-full">
            <div className="mx-auto  p-5 w-2/5 bg-slate-300 rounded-sm h-full overflow-auto">
                 <div className='text-center text-4xl font-semibold'>{detail.title}</div>
                 <div className='text-center text-base my-5'>
                    时间：<span className='mr-5'>{detail.created_at?.slice(0, 10)}</span>
                    类型：<span className='bg-blue-400 inline-block p-1 rounded-sm text-white'>{detail.articletype}</span>
                 </div>
                 <div>
                    <div dangerouslySetInnerHTML={{__html: DOMPurify.sanitize(detail.content)}}></div>
                 </div>
            </div>
        </div>
    )

}