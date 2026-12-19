import { useAtom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';

export interface User {
  name: string;
  email: string;
  phone: string;
}

const userAtom = atomWithStorage<User | null>('petfinder:user', null);

export function useUser() {
  const [user, setUser] = useAtom(userAtom);

  return {
    user,
    isLoggedIn: Boolean(user),
    login: (data: User) => setUser(data),
    updateUser: (data: User) => setUser(data),
    logout: () => setUser(null),
  };
}
