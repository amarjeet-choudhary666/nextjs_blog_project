import React, { useEffect } from 'react';
import { GetStaticPaths, GetStaticProps } from 'next';
import Navbar from '@/components/Navbar';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, wrapper } from '@/store';
import { fetchPostRequest, fetchPostSuccess } from '@/store/slices/postsSlice';
import { postService } from '@/utils/api';
import Link from 'next/link';

export default function BlogDetail() {
  const dispatch = useDispatch();
  const { selected: post, loading } = useSelector((state: RootState) => state.posts);

  useEffect(() => {
    // If navigated client-side without preloaded post, fetch from saga
    if (!post) {
      const id = window.location.pathname.split('/').pop();
      if (id) dispatch(fetchPostRequest(Number(id)));
    }
  }, [dispatch, post]);

  if (!post || loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="container mx-auto px-4 lg:px-6 pt-24">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 lg:px-6 pt-24 pb-12">
        <Link href="/blog" className="text-blue-600">← Back to Blog</Link>
        <h1 className="text-3xl font-bold mt-4 mb-4">{post.title}</h1>
        <div className="prose max-w-none whitespace-pre-wrap">{post.body}</div>
        <div className="mt-6 flex gap-2 flex-wrap">
          {post.tags?.map((tag: string) => (
            <span key={tag} className="px-2 py-1 text-xs bg-gray-100 rounded-full">#{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  // Pre-generate a few paths for SSG; fallback for the rest
  const posts = await postService.fetchPosts();
  const paths = posts.slice(0, 10).map((p: { id: number }) => ({ params: { id: String(p.id) } }));
  return { paths, fallback: 'blocking' };
};

export const getStaticProps: GetStaticProps = wrapper.getStaticProps((store) => async (ctx) => {
  const id = Number(ctx.params?.id);
  try {
    const post = await postService.fetchPostById(id);
    store.dispatch(fetchPostSuccess(post));
  } catch {
    return { notFound: true };
  }
  return { props: {}, revalidate: 60 };
});


