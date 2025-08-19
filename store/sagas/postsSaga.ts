import { call, put, takeLatest } from 'redux-saga/effects';
import {
  fetchPostsRequest,
  fetchPostsSuccess,
  fetchPostsFailure,
  fetchPostRequest,
  fetchPostSuccess,
  fetchPostFailure,
} from '../slices/postsSlice';
import { postService } from '@/utils/api';

function* handleFetchPosts(): Generator<any, void, any> {
  try {
    const posts = yield call(postService.fetchPosts);
    yield put(fetchPostsSuccess(posts));
  } catch (error: any) {
    yield put(fetchPostsFailure(error.message || 'Failed to fetch posts'));
  }
}

function* handleFetchPost(action: ReturnType<typeof fetchPostRequest>): Generator<any, void, any> {
  try {
    const postId = action.payload;
    const post = yield call(postService.fetchPostById, postId);
    yield put(fetchPostSuccess(post));
  } catch (error: any) {
    yield put(fetchPostFailure(error.message || 'Failed to fetch post'));
  }
}

export default function* postsSaga(): Generator<any, void, any> {
  yield takeLatest(fetchPostsRequest.type, handleFetchPosts);
  yield takeLatest(fetchPostRequest.type, handleFetchPost);
}
