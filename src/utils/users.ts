import { UserBasic } from 'types';

export const getUserFullName = (user: UserBasic): string => {
  return `${user.firstname} ${user.lastname}`
}

export const getUserInitials = (user: UserBasic): string => {
  return getUserFullName(user).split(' ').map((word) => word[0]).join('').toUpperCase();
}
