"use client"

import {useState}from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea"
import {addCategory} from "@/lib/addNews"
import {getClient,updataClient,addClient} from "@/lib/cotegory"
import { useRouter } from "next/navigation";
import MDEditor from "@uiw/react-md-editor"

export default function AddNews() {
 const router = useRouter();
 const [title, setTitle] = useState<any>("");
 const [excerpt, setExcerpt] = useState<any>("");
 const [articleType, setArticleType] = useState<any>("");
 const [content, setContent] = useState<any>("");
 const [error, setError] = useState<string | null>(null);
 const [isLoading, setIsLoading] = useState(false);



 const handleLogin = async (e: React.FormEvent) => {
     e.preventDefault();
      setIsLoading(true)

     
      
 
     try {
      let data={
        title,
        excerpt,
        articletype:articleType,
        content
      }

      let clientList=await getClient({catName:articleType})
      if(clientList.length>0){
        let per=clientList[0]
        per.num=per.num+1
        await updataClient(per)
      }else{
        let per={catName:articleType,num:1}
        await addClient(per)
      }
      //录入数据
      await addCategory(data)

      router.push("/");
     } catch (error: unknown) {

     } finally {
       setIsLoading(false)
     }
   };
  return (
    <div >
      <div className="w-2/3 mx-auto p-5">
          <Card>
        <CardHeader>
          <CardTitle className="text-2xl">添加文章</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="title">标题</Label>
                <Input
                  id="title"
                  type="text"
                  placeholder="请输入标题"
                  required
                  value={title}
                  onChange={(e) =>setTitle(e.target.value) }
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="excerpt">摘要 (可选)</Label>
              <Textarea
                id="excerpt"
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="输入文章摘要..."
                rows={3}
                required
              />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="articleType">类型</Label>
                <Input
                  id="articleType"
                  placeholder="请输入类型"
                  required
                  value={articleType}
                  onChange={(e) =>setArticleType(e.target.value) }
                />
              </div>
              <div className="grid gap-2">
                 <Label htmlFor="content">内容</Label>
               <MDEditor
                id="content"
                value={content}
                onChange={(val) => setContent(val)}
                height={600}
               />
              </div>
              {error && <p className="text-sm text-red-500">{error}</p>}
              <Button type="submit" className="w-20 mx-auto bg-blue-500" disabled={isLoading}>
                {isLoading ? "添加中" : "添加"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
      </div>
    </div>
  );
}
