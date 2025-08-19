import React, { useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import ItemList from '@/components/itemList';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, wrapper } from '@/store';
import { fetchPostsRequest } from '@/store/slices/postsSlice';
import { postService } from '@/utils/api';

export default function BlogList() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state: RootState) => state.posts);

  useEffect(() => {
    dispatch(fetchPostsRequest());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 lg:px-6 pt-24 pb-12">
        <h1 className="text-3xl font-bold mb-6">Blog</h1>
        <ItemList
          items={items}
          loading={loading}
          error={error}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          renderItem={(post) => (
            <article key={post.id} className="bg-white rounded-xl shadow p-6">
              <h2 className="text-xl font-semibold mb-2">
                <Link href={`/blog/${post.id}`} className="text-blue-600 hover:underline">
                  {post.title}
                </Link>
              </h2>
              <p className="text-gray-600 line-clamp-3">{post.body}</p>
              <div className="mt-4 flex gap-2 flex-wrap">
                {post.tags?.map((tag) => (
                  <span key={tag} className="px-2 py-1 text-xs bg-gray-100 rounded-full">#{tag}</span>
                ))}
              </div>
            </article>
          )}
        />
      </div>
    </div>
  );
}

export const getServerSideProps = wrapper.getServerSideProps((store) => async () => {
  try {
    // Prefetch posts for SSR hydration
    const posts = await postService.fetchPosts();
    store.dispatch({ type: 'posts/fetchPostsSuccess', payload: posts });
  } catch (e) {
    // no-op
  }
  return { props: {} };
});


