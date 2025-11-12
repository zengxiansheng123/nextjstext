import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
)

export default  supabase

export type Book={
    id?:string,
    name:string,
    auther:string,
    intro:string,
    count:number,
}
//新增
export const createBook=async(book:Book)=>{
   const { data,error } = await supabase.from('books').insert(book)
  if(error){
    console.error(error)
    throw error
  }
  return data
}


//新增
export const getBook=async()=>{
   const { data, error } = await supabase.from('books').select()
  if(error){
    console.error(error)
    throw error
  }
  return data
}

//修改
export const updataBook=async(book:Book)=>{
   const { error } = await supabase.from('books').update(book).eq('id', book.id)
  if(error){
    console.error(error)
    throw error
  }
  return book
}

//删除
export const deleteBook=async(id:string)=>{
   const { error } =await supabase.from('books').delete().eq('id', id)
  if(error){
    console.error(error)
    throw error
  }
  return id
}







