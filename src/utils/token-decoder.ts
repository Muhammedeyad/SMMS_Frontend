import { jwtDecode } from 'jwt-decode';

interface JwtPayload {
  uid: number;
  exp: string;
}

export const tokenDecoder = (token: string) => {
  try {
    const decoded: JwtPayload = jwtDecode(token);
    return decoded;
  } catch (error) {
    console.error('Error decoding JWT token', error);
    return null;
  }
};
