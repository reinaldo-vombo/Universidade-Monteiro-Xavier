import React from 'react'

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { CalendarIcon } from "lucide-react";

export function SidebarPost({ post }: { post: any }) {
   return (
      <a href="#" className="group">
         <Card className="overflow-hidden p-0">
            <CardContent className="flex p-0">
               <div className="relative aspect-4/3 w-1/3">
                  <img
                     src={post.imageUrl}
                     alt={post.title}
                     className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
               </div>
               <div className="w-2/3 p-4">
                  <Badge variant="outline" className="mb-2 text-xs">
                     {post.category}
                  </Badge>
                  <h4 className="group-hover:text-primary line-clamp-2 font-medium transition-colors">
                     {post.title}
                  </h4>
                  <div className="text-muted-foreground mt-2 flex items-center text-xs">
                     <CalendarIcon className="mr-1 h-3 w-3" />
                     <span>{post.date}</span>
                  </div>
               </div>
            </CardContent>
         </Card>
      </a>
   );
}