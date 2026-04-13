import { AuthForm } from '../components/AuthForm'

export function Register() {
  return (
    <AuthForm
      title="Create an Account"
      description="Join Inkwell to start reading or writing"
      submitLabel="Create Account"
      alternateText="Already have an account?"
      alternateLabel="Login"
      alternateTo="/login"
      showName
    />
  )
}
