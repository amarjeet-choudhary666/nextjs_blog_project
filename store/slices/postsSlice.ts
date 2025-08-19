import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface PostSummary {
  id: number;
  title: string;
  body: string;
  userId?: number;
  tags?: string[];
}

interface PostsState {
  items: PostSummary[];
  selected: PostSummary | null;
  loading: boolean;
  error: string | null;
}

const initialState: PostsState = {
  items: [],
  selected: null,
  loading: false,
  error: null,
};

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    fetchPostsRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchPostsSuccess: (state, action: PayloadAction<PostSummary[]>) => {
      state.items = action.payload;
      state.loading = false;
    },
    fetchPostsFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    fetchPostRequest: (state, _action: PayloadAction<number>) => {
      state.loading = true;
      state.error = null;
    },
    fetchPostSuccess: (state, action: PayloadAction<PostSummary>) => {
      state.selected = action.payload;
      state.loading = false;
    },
    fetchPostFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  fetchPostsRequest,
  fetchPostsSuccess,
  fetchPostsFailure,
  fetchPostRequest,
  fetchPostSuccess,
  fetchPostFailure,
} = postsSlice.actions;

export default postsSlice.reducer;


