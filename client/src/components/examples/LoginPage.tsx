import LoginPage from '../LoginPage';

export default function LoginPageExample() {
  const handleLogin = (username: string, password: string, twoFactorCode?: string) => {
    console.log('Login attempted:', { username, twoFactorCode });
  };

  return <LoginPage onLogin={handleLogin} />;
}
