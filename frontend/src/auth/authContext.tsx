import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { loginApi } from '../api/auth.api';

type Role = 'ADMIN' | 'USER';

interface User {
  id: string;
  email: string;
  role: Role;
}

interface AuthState {
  user: User | null;
  token: string | null;
}

const initialState: AuthState = {
  user: null,
  token: null,
};

type Action =
  | { type: 'LOGIN'; payload: AuthState }
  | { type: 'LOGOUT' };

function reducer(state: AuthState, action: Action): AuthState {
  switch (action.type) {
    case 'LOGIN':
      return action.payload;
    case 'LOGOUT':
      return initialState;
    default:
      return state;
  }
}

const AuthContext = createContext<any>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Restore auth on refresh
  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    if (token && user) {
      dispatch({
        type: 'LOGIN',
        payload: { token, user: JSON.parse(user) },
      });
    }
  }, []);

  const login = async (email: string, password: string) => {
    const data = await loginApi({ email, password });

    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));

    dispatch({
      type: 'LOGIN',
      payload: { token: data.token, user: data.user },
    });

    return data.user;
  };

  const logout = () => {
    localStorage.clear();
    dispatch({ type: 'LOGOUT' });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
