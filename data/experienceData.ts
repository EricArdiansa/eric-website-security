interface Pentest {
  target: string
  year: number
  method: 'Blackbox' | 'Greybox' | 'Whitebox'
}

interface Job {
  title: string
  period: string
}

// Shown on /projects, newest first. Never put client names here.
export const pentests: Pentest[] = [
  { target: 'XDR bypass on banking internal network', year: 2026, method: 'Greybox' },
  { target: 'Banking internal network', year: 2026, method: 'Greybox' },
  { target: 'Banking desktop app', year: 2026, method: 'Greybox' },
  { target: 'Finance mobile app', year: 2025, method: 'Blackbox' },
  { target: 'Transportation mobile app', year: 2025, method: 'Blackbox' },
  { target: 'Management web app', year: 2025, method: 'Blackbox' },
  { target: 'Employee management mobile app', year: 2025, method: 'Greybox' },
  { target: 'Government web application', year: 2024, method: 'Blackbox' },
  { target: 'Government internal network', year: 2024, method: 'Greybox' },
]

// Shown on /about, newest first
export const jobs: Job[] = [
  { title: 'Information Technology Security Specialist Lead', period: 'May 2026 to present' },
  { title: 'Information Technology Security Specialist', period: 'Jun 2025 to May 2026' },
  { title: 'Penetration Tester', period: 'Jun 2024 to Jun 2025' },
]
