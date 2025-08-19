import type { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { username, password } = req.body;
    
    const { data } = await axios.post('https://dummyjson.com/auth/login', {
      username,
      password,
      expiresInMins: 60
    }, {
      headers: { 'Content-Type': 'application/json' }
    });
    
    res.status(200).json(data);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Authentication failed';
    res.status(401).json({ message: errorMessage });
  }
}
