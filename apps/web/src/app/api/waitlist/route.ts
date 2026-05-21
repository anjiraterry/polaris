import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const FILE_PATH = path.join(DATA_DIR, "waitlist.json");

interface WaitlistEntry {
  email: string;
  name?: string;
  motivationStyle?: string;
  referralCode: string;
  referredBy?: string;
  position: number;
  referralCount: number;
  createdAt: string;
}

// Fallback: Helper to read waitlist
function getWaitlistFallback(): WaitlistEntry[] {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(FILE_PATH)) {
      fs.writeFileSync(FILE_PATH, JSON.stringify([]));
      return [];
    }
    const data = fs.readFileSync(FILE_PATH, "utf8");
    return JSON.parse(data || "[]");
  } catch {
    return [];
  }
}

// Fallback: Helper to save waitlist
function saveWaitlistFallback(data: WaitlistEntry[]): boolean {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(FILE_PATH, JSON.stringify(data, null, 2), "utf8");
    return true;
  } catch {
    return false;
  }
}

// Fallback: Register locally inside waitlist.json
function registerFallback(body: any) {
  const { email, name, motivationStyle, referredBy } = body;
  const waitlist = getWaitlistFallback();
  const cleanEmail = email.toLowerCase().trim();

  const existingIndex = waitlist.findIndex((e) => e.email === cleanEmail);
  if (existingIndex !== -1) {
    const entry = waitlist[existingIndex];
    return {
      message: "You are already on the waitlist!",
      position: existingIndex + 1,
      referralCode: entry.referralCode,
      referralCount: entry.referralCount,
      alreadyExists: true,
    };
  }

  const randomHex = Math.random().toString(36).substring(2, 8).toUpperCase();
  const referralCode = `POL-${randomHex}`;

  if (referredBy) {
    const referrer = waitlist.find((e) => e.referralCode === referredBy.toUpperCase().trim());
    if (referrer) {
      referrer.referralCount += 1;
      const refIndex = waitlist.findIndex((e) => e.referralCode === referrer.referralCode);
      if (refIndex > 0) {
        const targetIndex = Math.max(0, refIndex - 3);
        waitlist.splice(refIndex, 1);
        waitlist.splice(targetIndex, 0, referrer);
      }
    }
  }

  const newPosition = waitlist.length + 1;
  const newEntry: WaitlistEntry = {
    email: cleanEmail,
    name: name || undefined,
    motivationStyle: motivationStyle || "gentle",
    referralCode,
    referredBy: referredBy || undefined,
    position: newPosition,
    referralCount: 0,
    createdAt: new Date().toISOString(),
  };

  waitlist.push(newEntry);
  saveWaitlistFallback(waitlist);

  const updatedWaitlist = waitlist.map((entry, idx) => ({
    ...entry,
    position: idx + 1,
  }));
  saveWaitlistFallback(updatedWaitlist);

  return {
    message: "Successfully joined the waitlist!",
    position: newPosition,
    referralCode,
    referralCount: 0,
    alreadyExists: false,
  };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "A valid email is required." },
        { status: 400 }
      );
    }

    // Try calling the NestJS Postgres backend API first
    try {
      const response = await fetch("http://localhost:3000/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        // Fast timeout to fallback quickly if API/DB is offline
        signal: AbortSignal.timeout(2000),
      });

      if (response.ok) {
        const data = await response.json();
        return NextResponse.json(data);
      }
      
      console.warn("NestJS API returned non-200. Falling back to local JSON database.");
    } catch (apiError) {
      console.warn("NestJS API is unreachable. Falling back to local JSON database.");
    }

    // Fallback: Save to waitlist.json locally
    const fallbackResult = registerFallback(body);
    return NextResponse.json(fallbackResult);
  } catch (error) {
    console.error("Waitlist proxy error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    // Try calling the NestJS Postgres count API first
    try {
      const response = await fetch("http://localhost:3000/waitlist/count", {
        method: "GET",
        signal: AbortSignal.timeout(2000),
      });

      if (response.ok) {
        const data = await response.json();
        return NextResponse.json(data);
      }
    } catch (apiError) {
      console.warn("NestJS API is unreachable for count. Falling back to local JSON.");
    }

    // Fallback: Read length of local waitlist.json
    const waitlist = getWaitlistFallback();
    return NextResponse.json({ count: waitlist.length });
  } catch (error) {
    console.error("Waitlist count proxy error:", error);
    return NextResponse.json({ count: 0 });
  }
}

