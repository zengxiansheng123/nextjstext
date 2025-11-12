import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
)


type Content={
    title:string,
    excerpt:string,
    content:string,
    articletype:string,
}

//录入数据
export  const addCategory=async (content:Content )=>{
    const { data,error } = await supabase
  .from('article')
  .insert(content)
  if(error){
    console.error(error)
    throw error
  }
  return data
}

//获取数据

export  const getCategory=async ( datas:any )=>{
  console.log(datas,'datas');
  
 let query =supabase
  .from('article')
  .select("*", { count: 'exact' })
  if(datas.id){
    query.eq('id',datas.id)
  }
  if(datas.articletype){
    query.eq('articletype',datas.articletype)
  }
  if(datas.page){
    const from = (datas.page - 1) * datas.pageSize;
    const to = from + datas.pageSize - 1;
    query = query.range(from, to);
  }

  if(datas.ascending===1){
    query.order('created_at', { ascending: false }); // 最新发布
  }else{
    query.order('created_at', { ascending: true }); // 最新发布
  }
  
  
   const { data, error ,count } = await query
  if(error){
    console.error(error)
    throw error
  }
  return {
    lists:data ?? [],
    total:count ?? 0
  }
}

export  const getCategoryDetail=async ( id:any )=>{
 let query =supabase
  .from('article')
  .select("*")
  if(id){
    query.eq('id',id)
  }
   const { data, error } = await query
  if(error){
    console.error(error)
    throw error
  }
  return data[0] || {}
}