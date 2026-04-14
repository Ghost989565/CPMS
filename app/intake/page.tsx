import { redirect } from 'next/navigation'

const INTAKE_URL = 'https://cpms-nu.vercel.app/questionnaire'

export default function IntakeRedirectPage() {
  redirect(INTAKE_URL)
}
