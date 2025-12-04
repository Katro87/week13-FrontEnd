'use client';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { useState } from "react"

const API_URL = 'http://localhost:3001';

export function Alert({ onConfirm, blogId }) {
    const [loading, setLoading] = useState(false);

    const handleDelete = async () => {
        if (!blogId) {
            alert('❌ Error: No blog ID provided');
            return;
        }

        setLoading(true);
        console.log('🗑️ Deleting blog ID:', blogId);

        try {
            const response = await fetch(`${API_URL}/blog/${blogId}`, {
                method: 'DELETE',
                headers: { 
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            });

            console.log('Delete response status:', response.status);
            
            if (response.ok) {
                alert('✅ Blog deleted successfully!');
                if (onConfirm) onConfirm();
            } else {
                const errorText = await response.text();
                console.error('Delete error:', errorText);
                alert(`❌ Failed to delete: ${errorText}`);
            }
        } catch (error) {
            console.error('Network error:', error);
            alert('❌ Network error. Check backend connection.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant="destructive" disabled={loading}>
                    {loading ? 'Deleting...' : 'Delete'}
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Delete Blog</AlertDialogTitle>
                    <AlertDialogDescription>
                        Are you sure you want to delete this blog?
                        <br />
                        <span className="font-semibold">Blog ID: {blogId}</span>
                        <br />
                        This action cannot be undone.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel disabled={loading}>Cancel</AlertDialogCancel>
                    <AlertDialogAction 
                        onClick={handleDelete}
                        disabled={loading}
                        className="bg-red-600 hover:bg-red-700"
                    >
                        {loading ? 'Deleting...' : 'Yes, Delete'}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}