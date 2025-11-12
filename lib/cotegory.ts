import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
)



type Client={
    catName:string,
    num:number
}



//获取分类
export  const getClient=async ( pra:any )=>{
    let qur=supabase.from('category').select("*")

    if(pra.catName){
        qur.eq("catName",pra.catName)
    }

   const { data, error } = await qur
  if(error){
    console.error(error)
    throw error
  }
  return data
}

//更行分类
export  const updataClient=async ( book:any )=>{
   const { data, error } = await supabase
  .from('category')
  .update(book).eq("id",book.id)
  if(error){
    console.error(error)
    throw error
  }
  return data
}



//录入分类
export  const addClient=async (client:Client )=>{
    const { data,error } = await supabase
  .from('category')
  .insert(client)
  if(error){
    console.error(error)
    throw error
  }
  return data
}