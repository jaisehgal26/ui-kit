import Section from '@/components/section'
import { componentLinks } from '@/lib/links'

export default function Layout({ children }) {
  return <Section links={componentLinks} label="Components">{children}</Section>
}
