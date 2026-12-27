export const site = {
  name: 'Vesper',
  about: 'Night trains across Europe. Fall asleep in one city, wake up in another.',
  help: 'help@vesper.example',
}

/* The preview has no server, so it accepts these. Your turn: delete them, and <Demo> in components/fields.jsx. */
export const demo = { password: 'moonlight train', code: '204816' }

export const designs = [
  { id: 'ticket', name: 'Ticket', kind: 'Centered', text: 'The form is a ticket. Your name is printed on the stub while you type it.' },
  { id: 'window', name: 'Window', kind: 'Split with a picture', text: 'Form on one side, the view from your berth on the other. A stronger password brings the morning.' },
  { id: 'poster', name: 'Poster', kind: 'Full picture', text: 'The night train crosses the valley and the form sits in front of it. The sun rises here too.' },
  { id: 'stations', name: 'Stations', kind: 'Step by step', text: 'One question at a time, in large letters. The train moves on with each answer.' },
]

export const screens = [['sign-in', 'Sign in'], ['sign-up', 'Create account'], ['forgot', 'Forgot password'], ['inbox', 'Check your email'], ['code', 'One-time code'], ['new-password', 'New password']]
