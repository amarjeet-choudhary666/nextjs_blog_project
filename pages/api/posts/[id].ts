import type { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  try {
    const { data } = await axios.get(`https://dummyjson.com/posts/${id}`);
    res.status(200).json(data);
  } catch (e: any) {
    res.status(500).json({ message: e.message || 'Failed to fetch post' });
  }
}


