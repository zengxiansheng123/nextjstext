"use client"
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname} from 'next/navigation';

export default function  NavList() {
  const pathname = usePathname();        // /dashboard
  const getUrl=()=>{
     if(pathname=='/pages/category'){
        setTag(2)
     }else if(pathname=='/pages/addNews'){
        setTag(3)
     }else{
        setTag(1)
     }
  }
  const  [navList,setNavList]=useState<any>(
    [
    {
      index:1,
      name:"首页",
      path:'/pages',
    },
    {
      index:2,
      name:"分类",
      path:"/pages/category",
    },
    {
      index:3,
      name:"新文章",
      path:'/pages/addNews',
    }
  ]
  )
  const [tag,setTag]=useState<Number>(1)

  useEffect(()=>{
     getUrl()
  },[])

  return (
        <div className="flex text-gray-400  justify-between item-center">
             {navList.map((item:any,index:number)=>
             <div  key={index} 
             className={`p-1 border-b-2 mx-5 w-20 text-center h-10 rounded text-xl hover:text-2xl  ${item.index===tag ? 'text-white border-blue-500':'border-transparent'} transition `
             }>
              <Link  href={item.path}
              onClick={()=>{
                setTag(item.index)
              }}
              >
                {item.name}
              </Link>
             </div>
             
         )}
        </div>
       
  );
}
