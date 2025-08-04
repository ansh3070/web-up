import { type NextRequest, NextResponse } from "next/server"
import { initializeApp } from "firebase/app"
import { getFirestore, collection, addDoc } from "firebase/firestore"

// Firebase configuration
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, problem } = body

    // Validate input
    if (!email || !problem) {
      return NextResponse.json({ error: "Email and problem description are required" }, { status: 400 })
    }

    // Add to Firestore
    const docRef = await addDoc(collection(db, "inquiries"), {
      email: email.trim(),
      problem: problem.trim(),
      timestamp: new Date().toISOString(),
      status: "new",
      source: "website_contact_form",
      ip: request.ip || "unknown",
      userAgent: request.headers.get("user-agent") || "unknown",
    })

    return NextResponse.json({
      success: true,
      message: "Thank you! We'll get back to you soon.",
      id: docRef.id,
    })
  } catch (error: any) {
    console.error("Error adding document:", error)
    return NextResponse.json({ error: "Failed to submit inquiry. Please try again." }, { status: 500 })
  }
}
