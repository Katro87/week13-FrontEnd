'use client';
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"

// API base URL
const API_URL = 'http://localhost:3001';

export function Mydialog({ name, edit, blog, onSave, onBlogAdded }) {
    const [title, setTitle] = useState(blog?.title || '');
    const [description, setDescription] = useState(blog?.description || '');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!title.trim() || !description.trim()) {
            alert('Please fill in all fields');
            return;
        }

        setLoading(true);

        try {
            if (blog) {
                // EDIT existing blog
                console.log('Editing blog ID:', blog.id);
                const response = await fetch(`${API_URL}/blog/${blog.id}`, {
                    method: 'PUT',
                    headers: { 
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({ 
                        title: title.trim(), 
                        description: description.trim() 
                    })
                });

                if (response.ok) {
                    alert('✅ Blog updated successfully!');
                    if (onSave) onSave(title, description);
                } else {
                    const error = await response.text();
                    alert(`❌ Failed to update: ${error}`);
                }
            } else {
                // ADD new blog
                console.log('Adding new blog');
                const response = await fetch(`${API_URL}/blog`, {
                    method: 'POST',
                    headers: { 
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({ 
                        title: title.trim(), 
                        description: description.trim() 
                    })
                });

                console.log('Response status:', response.status);
                
                if (response.ok) {
                    const result = await response.json();
                    console.log('Blog added:', result);
                    alert('✅ Blog added to database!');
                    setTitle('');
                    setDescription('');
                    if (onBlogAdded) onBlogAdded();
                } else {
                    const error = await response.text();
                    alert(`❌ Failed to add blog: ${error}`);
                }
            }
        } catch (error) {
            console.error('Network error:', error);
            alert('❌ Network error. Check if backend is running on port 3001.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant={blog ? "outline" : "default"}>
                    {loading ? 'Processing...' : name}
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{edit}</DialogTitle>
                    <DialogDescription>
                        {blog ? 'Edit your blog' : 'Add new blog to database'}
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="title">Title *</Label>
                            <Input
                                id="title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="Blog title"
                                required
                                disabled={loading}
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="description">Description *</Label>
                            <Input
                                id="description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Blog description"
                                required
                                disabled={loading}
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline" type="button" disabled={loading}>
                                Cancel
                            </Button>
                        </DialogClose>
                        <Button type="submit" disabled={loading}>
                            {loading ? 'Saving...' : 'Save to Database'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}