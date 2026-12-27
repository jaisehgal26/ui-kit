import { Legal } from '@/components/legal'

export const metadata = { title: 'Terms' }

export default function Terms() {
  return <Legal title="Terms" date="January 1, 2027" short="You pay for each place, you can leave at the end of any month, and your data stays yours." parts={[
    ['agreement', 'The agreement', ['These terms are between you, the business that signs up, and Understudy. The person who signs up confirms that they may do so for the business.', 'If you have a signed contract with us, the contract comes first.']],
    ['service', 'What we provide', ['We send text messages to the people you enter, in the order and by the rules you choose, and we record their answers.', 'We try hard to reach people, but we cannot promise that somebody will say yes. The responsibility for your rota stays with you.']],
    ['you', 'What you agree to', ['Only enter people who know about it and have agreed to get texts. Do not use the service for advertising.', 'Keep your sign-in to yourself, and tell us quickly if someone else has it.']],
    ['price', 'Price and payment', ['The first 30 days are free. After that you pay in advance, for each month or each year.', 'If a price changes, we tell you 60 days before. You can leave until then.']],
    ['end', 'Ending it', ['You can end the agreement at the end of any month. We delete your data 90 days later, or sooner if you ask.']],
    ['liability', 'Liability', ['Here your lawyer describes what each side is responsible for, and up to which amount.']],
  ]} />
}
