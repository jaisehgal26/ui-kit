import { Legal } from '@/components/legal'

export const metadata = { title: 'Privacy' }

export default function Privacy() {
  return <Legal title="Privacy" date="January 1, 2027" short="We know names, phone numbers and shifts. We do not know why someone is ill, and we never ask." parts={[
    ['what', 'What we keep', ['For each person: name, phone number, language, jobs, hours and answers to our texts. For managers also an email address.', 'We do not keep reasons for being away. If someone writes one in a text, we delete it after 24 hours.']],
    ['why', 'Why we keep it', ['To find cover, to check your rules and to give you a file for payroll. Nothing else, and no advertising.']],
    ['who', 'Who sees it', ['Your managers see the sheet and the hours. The team sees who works when.', 'Phone companies carry the texts. Here you list every company that handles data for you, with its country.']],
    ['long', 'How long', ['Shifts and hours for as long as your plan says, one to three years. Texts for 90 days.']],
    ['rights', 'Your rights', ['Anyone can reply INFO to see what we know about them, and STOP to never hear from us again. You can also write to privacy@understudy.example.']],
    ['site', 'This website', ['It remembers your theme and your votes in your own browser. It sets no cookies and counts no visits.']],
  ]} />
}
