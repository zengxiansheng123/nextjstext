"use client"
import {getCategory} from "@/lib/addNews"
import { useEffect, useState } from 'react'
import { Button } from "@/components/ui/button";
import { useRouter,useSearchParams } from "next/navigation";
import DOMPurify from "dompurify"
export default function HomePage() {
    const [loading,setLoading]=useState<boolean>(false)
    const router = useRouter();
    const searchParams = useSearchParams();
    const articletype = searchParams.get('articletype'); // "123"
    const [list,setList]=useState<any>([])

    const whereList=[
        {
            type:1,
            name:"最新发布",
        },
        {
            type:2,
            name:"最早发布",
        },
    ]

    const [ascend,setAscend]=useState(1)

    const [whereTag,setWhereTag]=useState<any>({
        pageSize:'',
        page:'',
        articletype:articletype || '',
        ascending:ascend
    })

   


    const getData=async ()=>{
        setLoading(true)
        let data=whereTag
        data.ascending=ascend
      let {lists} = await getCategory(data)
      setList(lists)
      setLoading(false)
    }


    useEffect(()=>{
        getData()
    },[])



  return (
    <div>
        <div className="flex items-center">
            <div>排序方式：</div>
            <div className="flex">
                {whereList.map((item,index)=>
                 <div key={index} className={`${ascend==item.type ? 'bg-blue-500 text-white  ':'text-black'} p-2 rounded-sm cursor-pointer mr-3`}
                 onClick={()=>{
                    setAscend(item.type);
                    getData();
                 }}
                 >
                    {item.name}
                 </div>
                )}

            </div>
        </div>


            {
            list.length>0 && !loading? 
             <div className="flex flex-wrap grid gap-x-6 gap-y-4 grid-cols-3 px-5 py-10">
              {list.map((item:any,index:any)=>
               <div className="bg-zinc-300 rounded-sm cursor-pointer p-3 hover:shadow" key={index} onClick={()=>{
                  router.push(`/pages/detail/${item.id}`);
               }}>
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
                    <div dangerouslySetInnerHTML={{__html: DOMPurify.sanitize(item.content)}}></div>
                </div>
                <div className="bg-blue-400 inline-block p-1 rounded-sm text-white">
                    {item.articletype}
                </div>
               </div>
              )}
             </div>
            : !loading?
              <div className="bg-slate-200 relative right-20 mt-20 py-20 flex flex-col justify-center items-center">
                <div className="text-2xl">你还没有发布任何文章，请点击按钮添加</div>
                <div className="mt-20">
                  <Button type="submit" onClick={()=>{
                    router.push("/pages/addNews");
                  }} className="w-20 bg-blue-500">
                     发布文章
                  </Button>
                </div> 
              </div>
            :
            <div className="text-center">
                加载中
            </div>
            }
    </div>
  );
}
