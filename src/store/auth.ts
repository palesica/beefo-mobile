import { action, makeObservable, observable, runInAction } from 'mobx';
import { config } from 'const';
import { ImagePickerAsset } from 'expo-image-picker';
import { logger } from 'utils';

class AuthService {
  @observable public currentUser: any | null | undefined = undefined;
  @observable public signInLoading: boolean = false;
  @observable public signOutLoading: boolean = false;
  @observable public signUpLoading: boolean = false;
  @observable public updateCurrentUserLoading: boolean = false;

  constructor() {
    makeObservable(this);
  }

  @action
  public signIn = async (email: string, password: string): Promise<any> => {
    this.signInLoading = true;

    try {
      const response = await fetch(`${config.apiDomain}/auth/signin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          email,
          password,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Ошибка входа в систему');
      }

      const data = await response.json();
      
      await this.getCurrentUser();
      
      return data;
    } catch (error) {
      logger.error('Ошибка входа:', error);
      throw error;
    } finally {
      this.signInLoading = false;
    }
  }

  @action
  public signOut = async (): Promise<void> => {
    this.signOutLoading = true;

    try {
      const response = await fetch(`${config.apiDomain}/auth/signout`, {
        method: 'GET',
        credentials: 'include', // Для работы с cookies
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Ошибка выхода из системы');
      }

      this.currentUser = null;
    } catch (error) {
      logger.error('Ошибка выхода:', error);
      throw error;
    } finally {
      this.signOutLoading = false;
    }
  }

  @action
  public signUp = async ({ firstname, lastname, email, password, ...rest }: {
    firstname: string,
    lastname: string,
    email: string,
    password: string,
    avatarUrl?: string,
  }): Promise<void> => {
    this.signUpLoading = true;
    
    try {
      const response = await fetch(`${config.apiDomain}/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include', // Для работы с cookies
        body: JSON.stringify({
          firstname,
          lastname,
          email,
          password,
          ...rest,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Ошибка регистрации');
      }

      const data = await response.json();
      
      await this.getCurrentUser();
      
      return data;
    } catch (error) {
      logger.error('Ошибка регистрации:', error);
      throw error;
    } finally {
      this.signUpLoading = false;
    }
  }

  @action
  public getCurrentUser = async (): Promise<any> => {
    try {
      const response = await fetch(`${config.apiDomain}/auth/me`, {
        method: 'GET',
        credentials: 'include',
      });

      if (!response.ok) {
        if (response.status === 401) {
          this.currentUser = null;
          return null;
        }
        const errorData = await response.json();
        throw new Error(errorData.error || 'Ошибка получения профиля');
      }

      const userData = await response.json();

      this.currentUser = userData;
      return userData;
    } catch (error) {
      logger.error('Ошибка получения профиля:', error);
      this.currentUser = null;
      throw error;
    }
  }

  @action
  public updateCurrentUser = async ({
    firstname,
    lastname,
    avatar,
  }: {
    firstname?: string;
    lastname?: string;
    avatar?: ImagePickerAsset | null;
  }): Promise<void> => {
    this.updateCurrentUserLoading = true;
    try {
      const formData = new FormData();
      if (firstname !== undefined) formData.append('firstname', firstname);
      if (lastname !== undefined) formData.append('lastname', lastname);
      if (avatar) formData.append('avatar', {
        uri: avatar.uri,
        name: avatar.fileName || 'avatar.jpg',
        type: avatar.type || 'image/jpeg',
      } as any);

      const response = await fetch(`${config.apiDomain}/auth/me`, {
        method: 'PATCH',
        credentials: 'include',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Ошибка обновления профиля');
      }

      const userData = await response.json();

      runInAction(() => {
        this.currentUser = userData;
      });
    } catch (error) {
      logger.error('Ошибка обновления профиля:', error);
      throw error;
    } finally {
      this.updateCurrentUserLoading = false;
    }
  }
}

export default new AuthService();
