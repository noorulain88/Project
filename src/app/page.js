import Image from "next/image";

import Header from "../component/Header";
import Para from "@/component/Para";
import Likes from "@/component/likes";
export default function Home() {
  const fruits = ["apple", "banana", "orange", "grape", "mango", "peach"];
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Header title="Welcome to Next.js!" />
      <Header title="new project " />
      <Para  title="This is a paragraph component"/>
      <Para/>
    <Likes/>
      
    
    <ul>
      {fruits.map(function(item,index){
        return <li key={index}>{item}</li>
      })}
    </ul>

    </div>
  
  );
  
}




