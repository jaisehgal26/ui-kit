import Section from '@/components/section'
import { docs } from '@/lib/links'

export default function Layout({ children }) {
  return <Section links={docs} label="Docs">{children}</Section>
}
