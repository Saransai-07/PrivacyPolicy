import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import './Pages.css'

const DELETION_EMAIL = 'saransai.b@varsitymgmt.com'

type FormData = {
  fullName: string
  email: string
  organization: string
  statement: string
}

const initialFormData: FormData = {
  fullName: '',
  email: '',
  organization: '',
  statement: '',
}

function DataDeletion() {
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormData, string>> = {}

    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Full name is required.'
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Email address is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    // if (!formData.organization.trim()) {
    //   nextErrors.organization = 'Organization name is required.'
    // }

    if (!formData.statement.trim()) {
      nextErrors.statement = 'Please provide a brief deletion request statement.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!validate()) {
      return
    }

    const subject = encodeURIComponent('Data Deletion Request - Sri Chaitanya CRM')
    const body = encodeURIComponent(
      [
        'Data Deletion Request',
        '',
        `Full Name: ${formData.fullName.trim()}`,
        `Email: ${formData.email.trim()}`,
        `Organization: ${formData.organization.trim()}`,
        '',
        'Request Statement:',
        formData.statement.trim(),
      ].join('\n'),
    )

    setSubmitted(true)
    subject
    body
  }

  const handleReset = () => {
    setFormData(initialFormData)
    setErrors({})
    setSubmitted(false)
  }

  return (
    <div className="page">
      <article className="content-card policy-content">
        <h1>Data Deletion Request</h1>

        <p>
          If you are a user of <strong>Sri Chaitanya CRM</strong>, you have the right to request
          deletion of your account and all associated personal data.
        </p>

        <h2>What Gets Deleted</h2>
        <p>Upon a verified deletion request, we will remove the following data associated with your account:</p>
        <ul>
          <li>Your user profile and account credentials</li>
          <li>Profile photos uploaded by you</li>
          <li>Login activity and audit logs linked to your account</li>
          <li>Any personal information stored under your user record</li>
        </ul>

        <h2>Data That May Be Retained</h2>
        <p>
          Certain data may be retained where required by law, for legitimate business purposes,
          or when entered as part of organizational records (such as customer interaction notes
          created in the course of business). Retained data is handled in accordance with our
          Privacy Policy and applicable regulations.
        </p>

        <h2>Request Deletion</h2>
        <p>
          Fill in the form below with your account details. After submission, your email client
          will open with a pre-filled message to send to our team.
        </p>

        {submitted ? (
          <div className="form-success" role="status">
            <p>
              <strong>Request prepared.</strong> Your email client should open with your deletion
              request. If it did not open, please email{' '}
              <a href={`mailto:${DELETION_EMAIL}`}>{DELETION_EMAIL}</a> with the same details.
            </p>
            <button type="button" className="form-button form-button-secondary" onClick={handleReset}>
              Submit another request
            </button>
          </div>
        ) : (
          <form className="deletion-form" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="fullName">Full name</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                value={formData.fullName}
                onChange={handleChange}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'fullName-error' : undefined}
              />
              {errors.fullName && (
                <span id="fullName-error" className="form-error" role="alert">
                  {errors.fullName}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="email">Email address (CRM account)</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
              {errors.email && (
                <span id="email-error" className="form-error" role="alert">
                  {errors.email}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="organization">Organization name</label>
              <input
                id="organization"
                name="organization"
                type="text"
                autoComplete="organization"
                value={formData.organization}
                onChange={handleChange}
                aria-invalid={Boolean(errors.organization)}
                aria-describedby={errors.organization ? 'organization-error' : undefined}
              />
              {errors.organization && (
                <span id="organization-error" className="form-error" role="alert">
                  {errors.organization}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="statement">Deletion request statement</label>
              <textarea
                id="statement"
                name="statement"
                rows={4}
                placeholder="Briefly confirm that you want your account and associated personal data deleted."
                value={formData.statement}
                onChange={handleChange}
                aria-invalid={Boolean(errors.statement)}
                aria-describedby={errors.statement ? 'statement-error' : undefined}
              />
              {errors.statement && (
                <span id="statement-error" className="form-error" role="alert">
                  {errors.statement}
                </span>
              )}
            </div>

            <div className="form-actions">
              <button type="submit" className="form-button form-button-primary">
                Submit deletion request
              </button>
            </div>
          </form>
        )}

        <h2>Processing Time</h2>
        <p>
          We will verify your identity and process your deletion request within a reasonable
          timeframe. You will receive confirmation once your data has been deleted.
        </p>

        <h2>Questions</h2>
        <p>
          For any questions about data deletion or your privacy rights, please refer to our{' '}
          <Link to="/privacy-policy">Privacy Policy</Link> or contact us at{' '}
          <a href={`mailto:${DELETION_EMAIL}`}>{DELETION_EMAIL}</a>.
        </p>
      </article>
    </div>
  )
}

export default DataDeletion
