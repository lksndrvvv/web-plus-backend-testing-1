/// <reference types="jest" />
import { Post, PostsService } from './posts.service';

describe('PostsService', () => {
  let postsService: PostsService;

  const post: Omit<Post, 'id' | 'date'> = {
    text: 'Mocked post',
  };

  beforeEach(() => {
    postsService = new PostsService();

    postsService.create({ text: 'Some pre-existing post' });
  });

  it('should add a new post', () => {
    const createdPost = postsService.create(post);

    expect(createdPost).toEqual({
      text: post.text,
      id: '2',
      date: expect.any(String),
    });

    expect(postsService.find(createdPost.id)).toEqual(createdPost);
  });

  it('should find a post', () => {
    const createdPost = postsService.create(post);

    expect(postsService.find(createdPost.id)).toEqual(createdPost);

    expect(postsService.find('1')).toEqual({
      id: '1',
      text: 'Some pre-existing post',
      date: expect.any(String),
    });

    expect(postsService.find('999')).toBeUndefined();
  });
});
