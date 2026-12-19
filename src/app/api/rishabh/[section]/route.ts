import {notebook} from "@/content/notebook";

export function GET(request:Request){
 const section=new URL(request.url).pathname.split("/").filter(Boolean).pop();
 if (!section || !Object.hasOwn(notebook,section))return Response.json({error:"Unknown section"},{status:404});
 return Response.json(notebook[section as keyof typeof notebook],{headers:{"Cache-Control":"public, max-age=0, s-maxage=3600, stale-while-revalidate=86400","Access-Control-Allow-Origin":"*"}});
}