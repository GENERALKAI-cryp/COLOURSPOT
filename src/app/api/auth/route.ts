import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';

export async function POST(request: Request) {
  try {
    const { password } = await request.json();
    
    const hash = process.env.ADMIN_PASSWORD_HASH;
    
    if (!hash) {
      console.error("ADMIN_PASSWORD_HASH is not set in environment variables.");
      return NextResponse.json({ success: false, message: 'Server configuration error' }, { status: 500 });
    }

    const isValid = await bcrypt.compare(password, hash);
    
    if (isValid) {
      const response = NextResponse.json({ success: true });
      response.cookies.set({
        name: 'admin_session',
        value: 'authenticated',
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 60 * 60 * 24 * 7, // 1 week
        path: '/',
      });
      return response;
    }
    
    return NextResponse.json({ success: false, message: 'Invalid password' }, { status: 401 });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Bad request' }, { status: 400 });
  }
}
