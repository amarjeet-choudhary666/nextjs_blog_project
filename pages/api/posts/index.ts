import type { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';

export default async function handler(_req: NextApiRequest, res: NextApiResponse) {
  try {
    const { data } = await axios.get('https://dummyjson.com/posts');
    res.status(200).json(data.posts);
  } catch (e: any) {
    res.status(500).json({ message: e.message || 'Failed to fetch posts' });
  }
}


