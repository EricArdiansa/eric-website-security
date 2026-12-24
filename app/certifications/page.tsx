import certificationsData from '@/data/certificationsData'
import PageHeader from '@/components/PageHeader'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'Certifications' })

const isProduction = process.env.NODE_ENV === 'production'

export default function Certifications() {
  const certifications = certificationsData.filter((c) => !isProduction || !c.draft)

  return (
    <>
      <PageHeader title="Certifications">
        <p>Certifications I have earned, with proof for each one.</p>
      </PageHeader>
      {certifications.length === 0 ? (
        <p className="border-t border-gray-200 py-8 text-gray-600 dark:border-gray-800 dark:text-gray-400">
          No certifications listed yet.
        </p>
      ) : (
        <ul className="divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-800 dark:border-gray-800">
          {certifications.map(
            ({ title, issuer, date, result, credentialId, file, verifyUrl, draft }) => (
              <li
                key={`${issuer} ${title}`}
                className="grid gap-x-8 gap-y-4 py-6 md:grid-cols-[1fr_auto] md:items-center"
              >
                <div>
                  <h2 className="display text-xl">
                    {title}
                    {draft && <span className="text-gray-500"> (draft)</span>}
                  </h2>
                  <p className="mt-2 text-gray-600 dark:text-gray-400">
                    {[issuer, date, result].filter(Boolean).join(', ')}
                  </p>
                  {credentialId && (
                    <p className="mt-1 break-all text-sm text-gray-600 dark:text-gray-400">
                      Credential ID: {credentialId}
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                  {file && (
                    <a
                      href={file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                      aria-label={`View certificate: ${title}`}
                    >
                      View certificate
                    </a>
                  )}
                  {verifyUrl && (
                    <a
                      href={verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded bg-primary-600 px-4 py-2 font-medium text-white hover:bg-primary-700"
                      aria-label={`Verify: ${title}`}
                    >
                      Verify
                    </a>
                  )}
                </div>
              </li>
            )
          )}
        </ul>
      )}
    </>
  )
}
