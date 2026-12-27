export const customers = [
  {
    id: 'marrow', name: 'Marrow', kind: 'Restaurant', city: 'Portland', poster: 'plate', people: 34, places: 1, minutes: 6,
    line: 'Marrow stopped calling from the walk-in fridge', by: 'Dana Whitlock', role: 'Owner of Marrow',
    quote: 'I used to make the calls from the walk-in fridge, because it was the only quiet place. Now I read about it afterwards.',
    story: [
      ['Before', ['Marrow seats sixty and runs with six people a night. When one of them fell ill, Dana had a list of phone numbers taped inside a cupboard and about an hour before the doors opened.', 'Most nights someone said yes. It took nine calls, and it was usually the same two people, because they were the ones who picked up.']],
      ['What changed', ['Dana entered who can work which station and set one rule: whoever has the fewest hours this week is asked first. The two people who always said yes now have their Fridays back about half the time.', 'In the first three months, 41 shifts fell out. Understudy covered 38 of them. Dana covered the other three herself, and says that is about right.']],
      ['What she would tell others', ['Put the dishwashers in first. It is the job nobody thinks about, and the one that stops a kitchen fastest.']],
    ],
  },
  {
    id: 'hotel-alder', name: 'Hotel Alder', kind: 'Hotel', city: 'Aarhus', poster: 'windows', people: 210, places: 3, minutes: 9,
    line: 'Three hotels now share one night team', by: 'Jens Holm', role: 'Head of operations, Hotel Alder',
    quote: 'We had three lists of night porters who all lived in the same street. Now it is one list, and nobody works two nights in a row.',
    story: [
      ['Before', ['Hotel Alder has three houses within a short walk of each other. Each had its own night porters and its own agency bill.', 'If a porter was ill, the hotel called the agency. That cost twice as much and brought someone who did not know where the fuse box was.']],
      ['What changed', ['All three houses now ask from one shared list. People see which house it is before they answer, and the 11 hours of rest between shifts apply across all three.', 'Agency nights went from 26 a month to four.']],
      ['What he would tell others', ['Share the people before you share the software. We spent a week letting every porter work one night in each house.']],
    ],
  },
  {
    id: 'common-loaf', name: 'Common Loaf', kind: 'Bakery', city: 'Leeds', poster: 'loaves', people: 48, places: 5, minutes: 11,
    line: 'At 3 am, nobody wants to pick up the phone', by: 'Ruth Adeyemi', role: 'Bakery manager, Common Loaf',
    quote: 'You cannot ring someone at three in the morning. You can text them, and it turns out bakers are awake.',
    story: [
      ['Before', ['The ovens at Common Loaf go on at 3 am. If a baker was ill, Ruth found out at 2:50 and baked alone.']],
      ['What changed', ['People choose the hours in which they may be asked. Eleven bakers said that nights are fine, as long as it is a text and not a call.', 'Understudy sends one text at a time and waits eight minutes at night instead of five. Ruth has baked alone once since October.']],
      ['What she would tell others', ['Pay a little more for the shifts that start before five. We add $3 an hour, and the text says so.']],
    ],
  },
  {
    id: 'quay-clinic', name: 'Quay Clinic', kind: 'Clinic', city: 'Bristol', poster: 'cross', people: 96, places: 2, minutes: 8,
    line: 'No nurse is asked twice in one day', by: 'Dr. Hana Marek', role: 'Clinic director, Quay Clinic',
    quote: 'Our nurses were tired of saying no. Being asked once, politely, by a text that already knows your hours is a different thing.',
    story: [
      ['Before', ['Quay Clinic needs a certain number of nurses in the building at all times. When one was ill, everybody off duty got the same message, and everybody felt bad about it.']],
      ['What changed', ['Only people with the right certificate are asked, and never more than once a day. If nobody can come, the clinic knows within forty minutes and moves appointments early.', 'In a survey after six months, 9 out of 10 nurses said they mind being asked less than before.']],
      ['What she would tell others', ['Tell people that no is a fine answer. We put it in the text.']],
    ],
  },
  {
    id: 'ninth-bell', name: 'Ninth Bell', kind: 'Café', city: 'Chicago', poster: 'bell', people: 22, places: 2, minutes: 4,
    line: 'Two cafés, one opening shift, no more closed doors', by: 'Omar Siddiq', role: 'Founder of Ninth Bell',
    quote: 'We used to open late about twice a month. This year we have not done it once.',
    story: [
      ['Before', ['Ninth Bell opens at 6:30 am with two people. If one of them was ill, the other waited outside for a second pair of hands, and so did the customers.']],
      ['What changed', ['Omar put the opening shift at the front of the line: Understudy asks two people at once for it, and the first yes gets it.', 'Since January, the doors have opened on time every morning.']],
      ['What he would tell others', ['Look at the hours report after a month. Ours showed that one person did a third of all covers, and that we owed them a raise.']],
    ],
  },
  {
    id: 'the-orpheum', name: 'The Orpheum', kind: 'Theater', city: 'Dublin', poster: 'curtain', people: 60, places: 1, minutes: 5,
    line: 'Yes, a real theater uses it too', by: 'Fionn Daly', role: 'Front of house, The Orpheum',
    quote: 'The actors have had understudies for four hundred years. It was time the ushers got some.',
    story: [
      ['Before', ['Without twelve ushers, The Orpheum may not open its balcony. That is 180 seats. Fionn once sold ice cream, tore tickets and closed the balcony doors in one evening.']],
      ['What changed', ['Shifts are open until an hour before the curtain. Understudy keeps asking, and tells Fionn how likely a full team is.', 'The balcony has stayed open for 212 shows in a row.']],
      ['What he would tell others', ['Ask your regulars. Eight of our ushers were in the audience first.']],
    ],
  },
]
export const customerOf = (id) => customers.find((c) => c.id === id)
