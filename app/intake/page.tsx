"use client"

import { useEffect } from "react"
import Link from "next/link"

const INTAKE_URL = "https://cpms-intake.netlify.app/questionnaire"

export default function IntakeRedirectPage() {
  useEffect(() => {
    window.location.replace(INTAKE_URL)
  }, [])

  return (
    <main className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-2xl font-bold mb-3">Redirecting to Questionnaire...</h1>
      <p className="text-muted-foreground mb-6">If you are not redirected, use the link below.</p>
      <Link href={INTAKE_URL} className="underline underline-offset-4">
        Open intake form
      </Link>
    </main>
  )
}
