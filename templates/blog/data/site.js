export const site = {
  name: 'Earshot',
  about: 'A magazine about the sounds around you, and why they sound that way.',
  url: 'https://example.com', /* your own address, for the feed and the sitemap */
  email: 'hello@example.com',
}
/* ground picks the colors behind the pictures of a topic: deep, dark, metal or tint */
export const topics = [
  { id: 'weather', name: 'Weather', ground: 'deep', text: 'Ice, rain and snow, and what they do to every other sound.' },
  { id: 'machines', name: 'Machines', ground: 'metal', text: 'The things in your home and on the rails that hum, whistle and click.' },
  { id: 'signals', name: 'Signals', ground: 'dark', text: 'Sounds that somebody made on purpose, to tell you something.' },
  { id: 'animals', name: 'Animals', ground: 'tint', text: 'Voices that were here first.' },
]
export const authors = [
  { id: 'wren-castellano', name: 'Wren Castellano', job: 'Editor', text: 'Wren has recorded sounds outdoors for eleven years, mostly before breakfast. She started Earshot after a neighbor asked why the lake was shouting.', keeps: 'Two microphones, a thermos and a very quiet coat.' },
  { id: 'dele-adewale', name: 'Dele Adewale', job: 'Writer, machines', text: 'Dele repaired kitchen appliances before he wrote about them. He can still name most fridges with his eyes closed.', keeps: 'A stethoscope with a screwdriver taped to it.' },
  { id: 'priya-raman', name: 'Priya Raman', job: 'Writer, animals and weather', text: 'Priya studied how birds learn songs, then left the lab for the hedge behind it.', keeps: 'A tent that leaks in one known place.' },
  { id: 'arvid-strom', name: 'Arvid Strom', job: 'Writer, signals', text: 'Arvid grew up beside a lighthouse and collects instructions for machines that no longer exist.', keeps: 'Forty foghorn timetables, sorted by coast.' },
]
export const topicOf = (id) => topics.find((topic) => topic.id === id)
export const authorOf = (id) => authors.find((author) => author.id === id)
