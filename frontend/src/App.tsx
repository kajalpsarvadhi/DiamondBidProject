import { AppRouter } from './app/router';
import { AuthProvider } from './auth/authContext';

export default function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
}
