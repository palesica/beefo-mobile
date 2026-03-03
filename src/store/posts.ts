import { action, makeObservable, observable, runInAction } from 'mobx';
import { Language, PostWithComments, Comment, CheckCommentResponse, Reply } from 'types';
import { config } from 'const';
import { logger } from 'utils';

class PostsService {
  @observable public getPostsLoading: boolean = false;
  @observable public getRepliesLoading: boolean = false;
  @observable public translatePostLoading: boolean = false;
  @observable public getCommentsLoading: boolean = false;
  @observable public addCommentLoading: boolean = false;
  @observable public generateCommentLoading: boolean = false;
  @observable public checkCommentLoading: boolean = false;
  @observable public deleteReplyLoading: boolean = false;
  @observable public posts: PostWithComments[] | null = null;
  @observable public replies: Reply[] | null = null;
  private page: number = 1;

  constructor() {
    makeObservable(this);
  }

  public getRepliesNum = (postId: string): number => {
    const reply = this.replies?.find((reply) => reply.id === postId);

    if (!reply) {
      return 0;
    }

    return reply.repliesCount;
  };

  @action
  public getPosts = async (reset = false): Promise<void> => {
    this.getPostsLoading = true;

    if (!this.posts) {
      this.posts = [];
    }

    if (reset) {
      this.page = 1;
    } else {
      this.page++;
    }

    try {
      const response = await fetch(`${config.apiDomain}/posts?page=${this.page}&limit=5`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.success && data.data.posts) {
        if (reset) {
          this.posts = data.data.posts.map((post: any) => ({ 
            ...post, 
            context: '', 
            comments: [] 
          }));
        } else {
          const filtered = data.data.posts.filter((post: any) => 
            !this.posts?.find(({ id }) => post.id === id)
          );

          runInAction(() => {
            this.posts!.push(...filtered.map((post: any) => ({ 
              ...post, 
              context: '', 
              comments: [] 
            })));
          });
        }
      }
    } catch (error) {
      logger.error('Error fetching posts:', error);
    } finally {
      runInAction(() => {
        this.getPostsLoading = false;
      });
    }
  };

  @action
  public getReplies = async (page = 1): Promise<void> => {
    this.getRepliesLoading = true;

    if (!this.replies) {
      this.replies = [];
    }

    try {
      const response = await fetch(`${config.apiDomain}/replies?page=${page}&limit=10`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.success && data.data.posts) {
        const filtered = data.data.posts.filter((post: any) => 
          !this.posts?.find(({ id }) => post.id === id)
        );

        runInAction(() => {
          this.replies = data.data.posts;
          this.posts!.push(...filtered.map((post: any) => ({ 
            ...post, 
            context: '', 
            comments: [] 
          })));
        });
      }
    } catch (error) {
      logger.error('Error fetching replies:', error);
    } finally {
      runInAction(() => {
        this.getRepliesLoading = false;
      });
    }
  };

  @action
  public deleteReply = async (postId: string): Promise<void> => {
    this.deleteReplyLoading = true;

    try {
      const response = await fetch(`${config.apiDomain}/replies/${postId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      if (this.replies?.length) {
        runInAction(() => {
          this.replies = this.replies!.filter((reply) => reply.id !== postId);
        });
      }
    } catch (error) {
      logger.error('Error deleting reply:', error);
    }
  };

  @action
  public resetReplies = async (): Promise<void> => {
    this.replies = null;
  };

  @action
  public getComments = async (postId: string, page = 1): Promise<Comment[]> => {
    this.getCommentsLoading = true;

    try {
      const response = await fetch(`${config.apiDomain}/posts/${postId}/comments?page=${page}&limit=10`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.success && data.data.comments) {
        const post = this.posts?.find((post) => post.id === postId);
        
        if (post) {
          // post.comments.push(...data.data.comments);
          post.comments = data.data.comments;
        }
        
        return data.data.comments;
      }

      return [];
    } catch (error) {
      logger.error('Error fetching comments:', error);
      return [];
    } finally {
      runInAction(() => {
        this.getCommentsLoading = false;
      });
    }
  };

  @action
  public addComment = async (postId: string, content: string): Promise<Comment | null> => {
    this.addCommentLoading = true;

    try {
      const response = await fetch(`${config.apiDomain}/posts/${postId}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ content }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.success && data.data) {
        const post = this.posts?.find((post) => post.id === postId);
        
        if (post) {
          post.comments.unshift(data.data);
        }
        
        return data.data;
      }

      return null;
    } catch (error) {
      logger.error('Error adding comment:', error);
      return null;
    } finally {
      runInAction(() => {
        this.addCommentLoading = false;
      });
    }
  };

  @action
  public generateComment = async (postId: string, lang: Language = Language.ENGLISH): Promise<Comment | null> => {
    this.generateCommentLoading = true;

    try {
      const response = await fetch(`${config.apiDomain}/posts/${postId}/comments/generate?lang=${lang}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.success && data.data) {
        const post = this.posts?.find((post) => post.id === postId);
        
        if (post) {
          post.comments.unshift(data.data);
        }
        
        return data.data;
      }

      return null;
    } catch (error) {
      logger.error('Error generating comment:', error);
      return null;
    } finally {
      runInAction(() => {
        this.generateCommentLoading = false;
      });
    }
  };

  @action
  public translateComment = async (comment: Comment, language: Language): Promise<void> => {
    this.translatePostLoading = true;

    try {
      const response = await fetch(`${config.apiDomain}/posts/${comment.id}/translate/${language}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.success && data.data.translatedText) {
        runInAction(() => {
          if (!comment.i18n) {
            comment.i18n = {};
          }

          comment.i18n[language.slice(0, 2)] = data.data.translatedText;
        });
      }
    } catch (error) {
      logger.error('Error translating comment:', error);
    } finally {
      runInAction(() => {
        this.translatePostLoading = false;
      });
    }
  };

  @action
  public checkComment = async (postId: string, content: string, lang: Language = Language.ENGLISH): Promise<CheckCommentResponse> => {
    this.checkCommentLoading = true;

    try {
      const response = await fetch(`${config.apiDomain}/posts/${postId}/comments/check`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ content, lang }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.success && data.data) {
        return {
          isCorrect: data.data.isCorrect,
          explanation: data.data.explanation || [],
          suggestedVersion: data.data.suggestedVersion || '',
        };
      }

      return {
        isCorrect: false,
        explanation: [],
        suggestedVersion: '',
      };
    } catch (error) {
      logger.error('Error checking comment:', error);
      return {
        isCorrect: false,
        explanation: ['Error occurred while checking comment'],
        suggestedVersion: '',
      };
    } finally {
      runInAction(() => {
        this.checkCommentLoading = false;
      });
    }
  };
}

export default new PostsService();