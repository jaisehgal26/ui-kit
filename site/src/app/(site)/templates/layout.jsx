import Section from '@/components/section'
import { templateLinks } from '@/lib/links'

export default function Layout({ children }) {
  return <Section links={templateLinks} label="Templates">{children}</Section>
}
