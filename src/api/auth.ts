const LOGIN_URL = 'https://apis.ccbp.in/login'

export type LoginCredentials = {
  username: string
  password: string
}

export type LoginSuccess = {
  jwt_token: string
}

export type LoginError = {
  error_msg: string
}

export async function login(credentials: LoginCredentials): Promise<LoginSuccess> {
  const res = await fetch(LOGIN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  })
  const data = await res.json()

  if (!res.ok) {
    throw new Error((data as LoginError).error_msg || 'Login failed')
  }
  return data as LoginSuccess
}
