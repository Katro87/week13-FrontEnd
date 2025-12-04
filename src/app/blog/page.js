'use client';
import MyCard from '@/components/custom/Mycard'
import { Mydialog } from '@/components/custom/Mydialog'
import React, { useEffect, useState } from 'react'

const API_URL = 'http://localhost:3001';

function Blog() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch blogs from database
  const fetchBlogs = async () => {
    try {
      console.log('Fetching blogs from:', `${API_URL}/blog`);
      const response = await fetch(`${API_URL}/blog`);
      
      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('Blogs received:', data);
      setBlogs(data);
      setError('');
    } catch (error) {
      console.error('Error fetching blogs:', error);
      setError(`Cannot connect to backend. Make sure it's running on port 3001.`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  if (loading) {
    return (
      <div className="bg-yellow-400 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl">Loading blogs from database...</p>
          <p className="text-sm mt-2">Connecting to: http://localhost:3001/blog</p>
        </div>
      </div>
    );
  }

  return (
    <div className='bg-yellow-400 min-h-screen p-4'>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6 p-4 bg-white rounded-lg shadow">
          <h1 className="text-3xl font-bold">All Blogs ({blogs.length})</h1>
          <div className="flex items-center gap-4">
            <Mydialog 
              name="Add Blog"
              edit="Add New Blog"
              onBlogAdded={fetchBlogs}
            />
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
            <p className="font-bold">Connection Error</p>
            <p>{error}</p>
            <p className="text-sm mt-2">Backend URL: http://localhost:3001/blog</p>
          </div>
        )}

        {/* Blogs Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
          {blogs.length === 0 ? (
            <div className="col-span-4 text-center py-12 bg-white rounded-lg shadow">
              <p className="text-2xl mb-4">No blogs found</p>
              <p className="text-gray-600 mb-6">Add your first blog using the "Add Blog" button</p>
            </div>
          ) : (
            blogs.map((blog) => (
              <MyCard
                key={blog.id}
                blog={blog}
                onBlogUpdated={fetchBlogs}
              />
            ))
          )}
        </div>

        {/* Debug Info */}
        <div className="mt-8 p-4 bg-white rounded-lg shadow">
          <h3 className="font-bold mb-2">Debug Information</h3>
          <div className="text-sm space-y-1">
            <p>Backend: http://localhost:3001</p>
            <p>Total blogs: {blogs.length}</p>
            <p>Status: {error ? '❌ Disconnected' : '✅ Connected'}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Blog