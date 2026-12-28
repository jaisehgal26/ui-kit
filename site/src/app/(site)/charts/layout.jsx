import Section from '@/components/section'
import { chartLinks } from '@/lib/links'

export default function Layout({ children }) {
  return <Section links={chartLinks} label="Charts">{children}</Section>
}
