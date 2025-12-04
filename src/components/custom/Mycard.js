'use client';
import React from 'react'
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Mydialog } from './Mydialog'
import { Alert } from './Alert'

function MyCard({ blog, onBlogUpdated }) {
    const handleEditSuccess = () => {
        console.log('Edit successful');
        if (onBlogUpdated) onBlogUpdated();
    };

    const handleDeleteSuccess = () => {
        console.log('Delete successful');
        if (onBlogUpdated) onBlogUpdated();
    };

    return (
        <div className='w-full h-full'>
            <Card className="h-full flex flex-col">
                <CardHeader>
                    <CardTitle>{blog.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                    <p className="line-clamp-4">{blog.description}</p>
                    <div className="mt-2 text-xs text-gray-500">
                        ID: {blog.id}
                    </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                    <Mydialog 
                        name="Edit"
                        edit="Edit Blog"
                        blog={blog}
                        onSave={handleEditSuccess}
                    />
                    <Alert 
                        onConfirm={handleDeleteSuccess}
                        blogId={blog.id}  // Pass blog.id here
                    />
                </CardFooter>
            </Card>
        </div>
    )
}

export default MyCard