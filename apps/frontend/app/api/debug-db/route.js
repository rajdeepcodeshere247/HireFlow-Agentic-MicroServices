import { PrismaClient } from '@prisma/client';
import { getServerSession } from 'next-auth';
import { NextResponse } from 'next/server';

const prisma = new PrismaClient();

export async function GET(request) {
  try {
    // 1. Check Database Connection & Tables
    let dbStatus = "Unknown";
    let userCount = 0;
    try {
      userCount = await prisma.user.count();
      dbStatus = "Connected successfully. Tables exist.";
    } catch (dbError) {
      dbStatus = `Database Error: ${dbError.message}`;
    }

    // 2. Check Session
    const session = await getServerSession();

    // 3. Check Environment Variables Presence (DO NOT PRINT SECRETS)
    const envStatus = {
      NEXTAUTH_URL: process.env.NEXTAUTH_URL || 'MISSING',
      HAS_NEXTAUTH_SECRET: !!process.env.NEXTAUTH_SECRET,
      HAS_GOOGLE_ID: !!process.env.GOOGLE_CLIENT_ID,
      HAS_GOOGLE_SECRET: !!process.env.GOOGLE_CLIENT_SECRET,
      HAS_DATABASE_URL: !!process.env.DATABASE_URL,
    };

    return NextResponse.json({
      dbStatus,
      userCount,
      session: session || "No session active",
      envStatus
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
