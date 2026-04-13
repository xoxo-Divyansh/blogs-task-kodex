import { AuthForm } from '../components/AuthForm'

export function Login() {
  return (
    <AuthForm
      title="Welcome Back"
      description="Sign in to your account to continue"
      submitLabel="Login"
      alternateText="Do not have an account?"
      alternateLabel="Sign up"
      alternateTo="/register"
    />
  )
}
