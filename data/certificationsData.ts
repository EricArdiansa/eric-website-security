export interface Certification {
  title: string
  issuer: string
  /** Free text, e.g. 'May 2024' */
  date?: string
  /** Exam result, e.g. 'passed with merit' */
  result?: string
  credentialId?: string
  /** Certificate file. Put it in public/static/certificates/, e.g. '/static/certificates/name.pdf' */
  file?: string
  /** Public proof page at the issuer (Credly, Accredible, etc.) */
  verifyUrl?: string
  /** true = only visible in dev mode, never on the live site */
  draft?: boolean
}

// Newest first: the page keeps this order
const certificationsData: Certification[] = [
  {
    title: 'Certified Mobile Pentester iOS (CMPen-iOS)',
    issuer: 'The SecOps Group',
    date: 'April 2026',
    result: 'passed with merit',
    credentialId: '11430574',
    file: '/static/certificates/cmpen-ios.pdf',
    verifyUrl:
      'https://candidate.speedexam.net/certificate.aspx?SSTATE=am4131EniU8ntjp4bO5mXSRWte2A9odx02//KirwTTLZLWEXM2RPD+h7Y43BaLU0fzSQRMFfW7/a/LL/vWVE82zgyIsZMY9WMgDorNDLiaU=',
  },
  {
    title: 'Web Application Penetration Tester eXtreme (eWPTX)',
    issuer: 'INE Security',
    date: 'December 2025',
    credentialId: '168595793',
    file: '/static/certificates/ewptx.png',
    verifyUrl: 'https://certs.ine.com/e8878be4-9854-41f9-aa57-e62a0bda6bc2',
  },
  {
    title: 'Certified Professional Penetration Tester (eCPPT)',
    issuer: 'INE Security',
    date: 'March 2025',
    credentialId: '138339670',
    file: '/static/certificates/ecppt.png',
    verifyUrl: 'https://certs.ine.com/855e97c4-8904-4a13-97c6-5d4108bc13b3',
  },
  {
    title: 'Certified Red Team Analyst (CRTA)',
    issuer: 'CyberWarFare Labs',
    date: 'February 2025',
    credentialId: 'CRTA-2011306',
    file: '/static/certificates/crta.pdf',
    verifyUrl: 'https://www.credential.net/d1ffa42c-4572-422b-8293-e82d2eb553e7',
  },
  {
    title: 'Junior Penetration Tester (eJPT)',
    issuer: 'INE Security',
    date: 'December 2024',
    credentialId: '128437140',
    file: '/static/certificates/ejpt.png',
    verifyUrl: 'https://certs.ine.com/9ab635b7-04d6-475f-b06b-a789f3365222',
  },
  {
    title: 'Certified AppSec Pentesting eXpert (CAPenX)',
    issuer: 'The SecOps Group',
    date: 'December 2024',
    result: 'passed with merit',
    credentialId: '9512218',
    file: '/static/certificates/capenx.pdf',
    verifyUrl:
      'https://candidate.speedexam.net/certificate.aspx?SSTATE=am4131EniU8ntjp4bO5mXUbeq+q2RBsPVjsbMztX+a+mB++dTgFPZdVW6PwQFUvT+OaYaxKKroN6xLo4cbiX93RfidMtMppZtLKIbh2nAVY=',
  },
  {
    title: 'Certified Cyber Security Analyst (C3SA)',
    issuer: 'CyberWarFare Labs',
    date: 'December 2024',
    credentialId: '88807d4f',
    file: '/static/certificates/c3sa.pdf',
    verifyUrl: 'https://app.kajabi.com/certificates/88807d4f',
  },
  {
    title: 'Certified Mobile Pentester Android (CMPen-Android)',
    issuer: 'The SecOps Group',
    date: 'November 2024',
    result: 'passed with merit',
    credentialId: '9382995',
    file: '/static/certificates/cmpen-android.pdf',
    verifyUrl:
      'https://candidate.speedexam.net/certificate.aspx?SSTATE=am4131EniU8ntjp4bO5mXY9u1NSs0w6NSoGuO4fOKSbRZiP4vOqW0grfb4xjZVQwP7QQoXkK+vPiOLNVU5dKbpXIK2bvDrMerdNLBQRevuc=',
  },
]

export default certificationsData
