import {
  bars,
  button,
  calendar,
  chat,
  checks,
  doc,
  icon,
  kanban,
  note,
  phoneScreen,
  progress,
  rows,
  side,
  split,
  stats,
  steps,
  table,
  toast,
  wave,
  windowScreen as win,
} from './ui.mjs';

const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

const tiles = (items) =>
  `<div class="tiles">${items
    .map(
      ([title, sub, state = '']) =>
        `<div class="tile ${state}"><b>${title}</b><small>${sub}</small></div>`,
    )
    .join('')}</div>`;

const routeMap = (stops) =>
  `<div class="map"><svg width="100%" height="150" viewBox="0 0 200 150" preserveAspectRatio="none"><path d="M0 40H200M0 105H200M45 0V150M130 0V150M0 140L200 10" stroke="#fff" stroke-width="7" fill="none"/><path d="M22 125L45 105H90L130 70V40H172" stroke="var(--d)" stroke-width="3.500" fill="none" stroke-linejoin="round"/>${stops
    .map(
      ([x, y], i) =>
        `<circle cx="${x}" cy="${y}" r="9" fill="var(--d)" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y + 3.5}" font-size="10" font-weight="800" fill="#fff" text-anchor="middle">${i + 1}</text>`,
    )
    .join('')}</svg></div>`;

const roofPhotos = `<div class="photos"><svg viewBox="0 0 80 52" preserveAspectRatio="xMidYMid slice"><rect width="80" height="52" fill="#bfe0f5"/><path d="M6 30L40 8l34 22z" fill="#8a4b32"/><rect x="14" y="30" width="52" height="22" fill="#e9ddca"/><rect x="35" y="38" width="10" height="14" fill="#7a5a43"/><rect x="20" y="35" width="9" height="8" fill="#6f93ab"/></svg><svg viewBox="0 0 80 52" preserveAspectRatio="xMidYMid slice"><rect width="80" height="52" fill="#9a5a3f"/><path d="M0 10H80M0 22H80M0 34H80M0 46H80M10 0V10M34 10V22M16 22V34M52 34V46M62 0V10M70 22V34" stroke="#6f3d2a" stroke-width="1.500"/><rect x="38" y="20" width="18" height="14" fill="#3b2a22"/></svg></div>`;

const stamps = (filled) =>
  `<div class="stamps">${Array.from({ length: 8 }, (_, i) => `<i class="${i < filled ? 'on' : ''}">${i < filled ? icon('check', 11) : ''}</i>`).join('')}</div>`;

export const SCREENS = {
  'healthcare-medical/scalric-clinic': win(
    'Clinic calendar',
    'Today · 3 chairs',
    calendar(
      ['Dr. Rao', 'Dr. Lee', 'Hygiene'],
      [
        [1, 1, 2, 'Maya Patel', 'Root canal', 'solid'],
        [2, 1, 1, 'Tom Reed', 'Check-up'],
        [3, 2, 2, 'Ana Cruz', 'Cleaning'],
        [2, 2, 2, 'Leo Park', 'Crown fitting', 'solid'],
        [1, 4, 2, 'Sara Kim', 'Whitening'],
        [3, 4, 1, 'Open slot', '', 'open'],
      ],
    ),
    toast('user', 'Maya Patel', 'Treatment plan updated'),
  ),
  'healthcare-medical/patient-engage': win(
    'Recalls and reminders',
    'This week',
    stats([
      ['42', 'Reminders sent'],
      ['36', 'Confirmed', '86%'],
      ['5', 'On waitlist'],
    ]) +
      rows([
        ['Priya Nair', '6-month recall · text sent', 'Booked', 'ok'],
        ['James Cole', 'Tomorrow 10:30', 'Confirmed', 'ok'],
        ['Elena Voss', 'Waitlist · any morning', 'Offered', 'warn'],
      ]),
  ),
  'healthcare-medical/carepath': win(
    'Treatment journey · Nina S.',
    'IVF cycle 2',
    steps([
      ['Consult', '3 Nov', 'done'],
      ['Scans', '12 Nov', 'done'],
      ['Stimulation', 'Day 6', 'now'],
      ['Retrieval', 'Planned', ''],
      ['Follow-up', 'Planned', ''],
    ]) +
      checks([
        ['Consent forms signed', 'All 3 documents on file', 'done'],
        ['Bloods and scan, day 6', 'Today 09:15', ''],
        ['Medication instructions', 'Sent to patient app', 'done'],
      ]),
  ),
  'healthcare-medical/clinic-pay': win(
    'Estimate #1048',
    'Awaiting deposit',
    split(
      doc('Treatment estimate', [
        ['Implant consultation', '120'],
        ['Implant and crown', '2,580'],
        ['Total', '2,700'],
      ]),
      side(
        'Payment plan',
        progress([
          ['Deposit', 100, '540'],
          ['Instalment 1', 0, '720'],
          ['Instalment 2', 0, '720'],
        ]) + button('Send payment link'),
      ),
      '1.35fr 1fr',
    ),
    toast('check', 'Deposit received', '540 paid by card'),
  ),
  'healthcare-medical/voice-receptionist': win(
    'Live call · 01:12',
    'Answering',
    wave('Speaking') +
      chat([
        ['them', 'Hi, can I get a cleaning this week?'],
        ['me', 'Of course. Thursday at 2:30 or Friday at 9?'],
        ['them', 'Thursday works.'],
      ]),
    toast('phone', 'Booked: Thu 2:30 pm', 'Confirmation text sent'),
  ),
  'healthcare-medical/ai-scribe': win(
    'Visit note · draft',
    'Listening 08:41',
    wave('Recording') +
      note([
        ['Subjective', 'Pain in lower left molar for four days, worse with cold drinks.'],
        ['Assessment', 'Reversible pulpitis.'],
        ['Plan', 'Replace filling.'],
      ]),
    toast('check', 'Ready for review', 'Clinician signs before saving'),
  ),
  'healthcare-medical/care-assistant': win(
    'Aftercare chat',
    'Your clinic protocol',
    chat([
      ['them', 'Can I eat after the extraction?'],
      ['me', 'Wait until numbness wears off, then soft foods for 24 hours. Avoid straws.'],
      ['them', 'It is still bleeding.'],
    ]),
    toast('bell', 'Escalated to nurse', 'Callback requested'),
  ),
  'healthcare-medical/claims-billing-ai': win(
    'Claim check · #C-2291',
    '1 issue found',
    table(
      ['Code', 'Service', 'Status'],
      [
        ['D0120', 'Periodic exam', ['Ready', 'ok']],
        ['D1110', 'Adult cleaning', ['Ready', 'ok']],
        ['D2392', 'Filling, 2 surfaces', ['Check', 'warn']],
      ],
      '52px 1fr 62px',
    ),
    toast('bell', 'Tooth number missing', 'Fix before you submit'),
  ),

  'education-training/scalric-academy': win(
    'Students and families',
    '214 enrolled',
    stats([
      ['214', 'Students'],
      ['38', 'Classes weekly'],
      ['12', 'Teachers'],
    ]) +
      rows([
        ['Aarav Shah', 'Piano · Grade 3 · Tue 4 pm', 'Paid', 'ok'],
        ['Mia Torres', 'Ballet · Juniors · Wed 5 pm', 'Paid', 'ok'],
        ['Noah Evans', 'Maths · Year 9 · Sat 10 am', 'Due', 'warn'],
      ]),
  ),
  'education-training/lesson-scheduler': win(
    'Weekly lessons',
    '2 make-up credits',
    calendar(WEEK, [
      [1, 1, 2, 'Piano', 'Aarav'],
      [2, 2, 2, 'Violin', 'Lily', 'solid'],
      [3, 1, 1, 'Vocal', 'Zoe'],
      [1, 3, 1, 'Open', '', 'open'],
      [4, 2, 2, 'Guitar', 'Max'],
      [5, 1, 2, 'Drums', 'Kai', 'solid'],
      [1, 4, 2, 'Cello', 'Ira'],
    ]),
    toast('clock', 'Make-up slot claimed', 'Wed 5:00 pm'),
  ),
  'education-training/progress': win(
    'Progress report · Lily M.',
    'Term 2',
    split(
      progress([
        ['Technique', 82],
        ['Sight reading', 64],
        ['Theory', 91],
        ['Performance', 73],
      ]),
      side(
        'Practice this week',
        bars([20, 35, 15, 40, 30], ['M', 'T', 'W', 'T', 'F'], 52) + button('Share with parents'),
      ),
    ),
  ),
  'education-training/showcase': win(
    'Winter recital',
    'Sat 12 Dec',
    stats([
      ['186', 'Tickets sold', 'of 220'],
      ['24', 'Performers'],
    ]) +
      split(
        rows([
          ['Junior Ballet', '6:00 pm · 12 dancers'],
          ['String Ensemble', '6:25 pm · 8 players'],
        ]),
        side('Seats left', '<p class="big">34</p>' + button('Share event page')),
        '1.5fr 1fr',
      ),
  ),
  'education-training/class-planner-ai': win(
    'Lesson plan · draft',
    'Needs approval',
    split(
      doc('Year 8 · Fractions', [
        ['Warm-up quiz', '10 min'],
        ['Worked examples', '15 min'],
        ['Pair practice', '20 min'],
        ['Exit ticket', '5 min'],
      ]),
      side(
        'Parent summary',
        '<p class="sm">Today we compared fractions. Ask your child to explain which is bigger, 3/4 or 5/8.</p>' +
          button('Approve and send'),
      ),
      '1.2fr 1fr',
    ),
  ),
  'education-training/front-desk-ai': win(
    'Enquiry · website chat',
    '9:47 pm',
    chat([
      ['them', 'Do you teach violin for a 7 year old?'],
      ['me', 'Yes. Beginner classes run Tuesday and Saturday. Would a free trial help?'],
      ['them', 'Saturday please.'],
    ]),
    toast('check', 'Trial lesson booked', 'Added to the timetable'),
  ),
  'education-training/learn-ai': win(
    'Class practice · Algebra',
    '2 need help',
    table(
      ['Student', 'Mastery', 'Next step'],
      [
        ['Ravi K.', '88%', ['Stretch', 'ok']],
        ['Hana O.', '71%', ['On track', 'grey']],
        ['Ben W.', '42%', ['Review', 'bad']],
      ],
      '1fr 60px 76px',
    ),
    toast('user', 'Ben is stuck', 'Linear equations, step 2'),
  ),
  'education-training/student-retention-ai': win(
    'Families to contact',
    '3 at risk',
    rows([
      ['Torres family', 'Missed 3 lessons in a row', 'High', 'bad'],
      ['Okafor family', 'Invoice 21 days overdue', 'Medium', 'warn'],
      ['Chen family', 'No practice logged in 2 weeks', 'Medium', 'warn'],
    ]) + button('Draft a friendly check-in'),
  ),

  'sports-fitness/scalric-fit': win(
    'Memberships',
    'December',
    stats([
      ['486', 'Active members', '+18'],
      ['94%', 'Payments collected'],
      ['31', 'Classes weekly'],
    ]) +
      bars(
        [310, 342, 368, 401, 430, 462, 486],
        ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        82,
      ),
  ),
  'sports-fitness/member-app': phoneScreen(
    'Hi, Jordan',
    'Your studio',
    stats([['12', 'day streak']]) +
      rows([
        ['HIIT 45', 'Today 6:00 pm'],
        ['Yoga Flow', 'Thu 7:30 am'],
      ]) +
      button('Check in'),
    toast('check', 'Class booked', 'HIIT 45'),
    toast('star', '12-day streak', 'Keep going'),
  ),
  'sports-fitness/coach': win(
    'Grading tracker',
    'Next: 18 Dec',
    table(
      ['Student', 'Belt', 'Attendance', 'Grading'],
      [
        ['Kenji A.', 'Orange', '22 / 20', ['Ready', 'ok']],
        ['Amara D.', 'Yellow', '17 / 16', ['Ready', 'ok']],
        ['Luca B.', 'Green', '14 / 24', ['Not yet', 'grey']],
      ],
      '1fr 55px 62px 58px',
    ),
    toast('star', '2 students ready', 'Invite them to grade'),
  ),
  'sports-fitness/leagues-and-courts': win(
    'Court bookings',
    'Saturday',
    calendar(
      ['Court 1', 'Court 2', 'Court 3', 'Court 4'],
      [
        [1, 1, 2, 'U12 League', 'Hawks v Owls', 'solid'],
        [2, 1, 1, 'Private', 'Coach Sam'],
        [3, 2, 2, 'U14 League', 'Fixture 6', 'solid'],
        [4, 1, 2, 'Member', 'Doubles'],
        [2, 3, 2, 'Camp', '16 players'],
        [1, 4, 1, 'Open', '', 'open'],
        [4, 4, 2, 'Member', 'Singles'],
      ],
    ),
  ),
  'sports-fitness/retention-ai': win(
    'Member health',
    '4 need a check-in',
    stats([
      ['4', 'At risk'],
      ['11', 'Re-engaged this month', '+3'],
    ]) + rows([['Dana Wells', 'No visit in 19 days', 'High', 'bad']]),
    toast('send', 'Check-in drafted', 'From Coach Ria'),
  ),
  'sports-fitness/fit-coach-ai': phoneScreen(
    'Week 3 plan',
    'Fit Coach',
    checks([
      ['Mon · Strength', '40 min', 'done'],
      ['Wed · Cardio', '30 min', 'done'],
      ['Fri · Mobility', '25 min', ''],
    ]) + button('Ask your coach'),
    toast('bell', 'Gentle nudge', 'Friday at 6 pm'),
    toast('user', 'Coach Ria', 'Great week!'),
  ),
  'sports-fitness/front-desk-ai': win(
    'Evening enquiry',
    '10:18 pm',
    chat([
      ['them', 'Do you have beginner boxing classes?'],
      ['me', 'We do. Monday and Wednesday at 7 pm. The first class is a free trial.'],
      ['them', 'Can I try Wednesday?'],
    ]),
    toast('check', 'Trial class booked', 'Wed 7:00 pm'),
  ),
  'sports-fitness/class-fill-ai': win(
    'Quiet class slots',
    'Next 7 days',
    progress([
      ['Tue 2:00 pm · Pilates', 30, '6 / 20'],
      ['Wed 11:00 am · Spin', 45, '9 / 20'],
      ['Thu 3:00 pm · Yoga', 75, '15 / 20'],
    ]) + button('Send offer to 48 off-peak members'),
  ),

  'travel-tourism/scalric-stay': win(
    'Rooms today',
    '82% occupied',
    stats([
      ['9', 'Arrivals'],
      ['7', 'Departures'],
      ['4', 'To clean'],
    ]) +
      tiles([
        ['101', 'Occupied', 'solid'],
        ['102', 'Clean'],
        ['103', 'Cleaning', 'on'],
        ['201', 'Occupied', 'solid'],
        ['202', 'Arriving 3 pm', 'on'],
        ['203', 'Clean'],
      ]),
  ),
  'travel-tourism/guest-journey': phoneScreen(
    'Room 204',
    'Welcome, Ms. Rivera',
    rows([
      ['Spa massage', 'Today 4:00 pm'],
      ['Dinner to room', 'Menu open'],
      ['Late checkout', 'Request'],
    ]) + button('Order now'),
    toast('check', 'Checked in', 'Online, 11:05'),
    toast('bell', 'Spa confirmed', '4:00 pm'),
  ),
  'travel-tourism/rentals': win(
    'Booking calendar',
    'Channels synced',
    calendar(WEEK, [
      [1, 1, 1, 'Beach Loft', 'Direct', 'solid'],
      [2, 1, 1, 'Beach Loft', 'Direct', 'solid'],
      [3, 2, 1, 'Pine Cabin', 'Channel'],
      [4, 2, 1, 'Pine Cabin', 'Channel'],
      [5, 2, 1, 'Pine Cabin', 'Channel'],
      [2, 3, 1, 'City Flat', 'Direct', 'solid'],
      [3, 3, 1, 'City Flat', 'Direct', 'solid'],
      [4, 4, 1, 'Open', '', 'open'],
      [1, 4, 1, 'Villa 3', 'Channel'],
    ]),
    toast('check', 'No double bookings', 'All calendars up to date'),
  ),
  'travel-tourism/tours': win(
    'Kayak tour · manifest',
    'Tomorrow 8 am',
    stats([
      ['14', 'Booked', 'of 16'],
      ['13', 'Waivers signed'],
      ['2', 'Guides'],
    ]) +
      rows([
        ['Marco Bianchi', '2 guests · waiver signed', 'Ready', 'ok'],
        ['Aisha Khan', '4 guests · waiver signed', 'Ready', 'ok'],
        ['Peter Lund', '1 guest · waiver pending', 'Remind', 'warn'],
      ]),
  ),
  'travel-tourism/concierge-ai': win(
    'Guest messages',
    'Text and chat apps',
    chat([
      ['them', 'Any sunset cruise tonight?'],
      ['me', 'Yes, 5:45 pm from the jetty. Two seats left. Shall I hold them?'],
      ['them', 'Yes, both please!'],
    ]),
    toast('star', 'Experience sold', 'Sunset cruise × 2'),
  ),
  'travel-tourism/revenue-ai': win(
    'Rate suggestions',
    'Next weekend',
    stats([
      ['91%', 'Forecast demand'],
      ['2 nights', 'Suggested min stay'],
    ]) + bars([48, 52, 50, 61, 88, 96, 70], ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], 48),
    toast('bell', 'Raise Sat rate 12%', 'You approve each change'),
  ),
  'travel-tourism/trip-planner-ai': win(
    'Itinerary · 3 days',
    'Draft quote',
    split(
      rows([
        ['Day 1 Harbour walk', 'Guide · 3 hours'],
        ['Day 2 Reef snorkel', 'Boat and lunch'],
        ['Day 3 Hill trek', 'Sunrise start'],
      ]),
      side(
        'Price for 2',
        '<p class="big">1,180</p><p class="sm">Built from your own tours.</p>' +
          button('Send to guest'),
      ),
      '1.6fr 1fr',
    ),
  ),
  'travel-tourism/booking-recovery-ai': win(
    'Recovered bookings',
    'This month',
    stats([
      ['38', 'Abandoned'],
      ['14', 'Won back', '37%'],
    ]) + rows([['Julia Meyer', 'Left at payment · message sent', 'Booked', 'ok']]),
    toast('send', 'Follow-up drafted', '“Your dates are still free”'),
  ),

  'home-property/field-service': win(
    'Dispatch board',
    'Today',
    kanban([
      [
        'Scheduled',
        [
          ['Leak repair', '14 Oak St · 1 pm'],
          ['Gutter clean', '8 Elm Rd · 3 pm'],
        ],
      ],
      [
        'On site',
        [
          ['Boiler service', 'Ravi · 11:20'],
          ['Lawn care', 'Crew B'],
        ],
      ],
      [
        'Done',
        [
          ['Tap replace', 'Signed off'],
          ['Roof patch', 'Photos added'],
        ],
      ],
    ]),
    toast('pin', 'Ravi arrived', 'Technician app update'),
  ),
  'home-property/quote-and-invoice': win(
    'Proposal #Q-318',
    'Signed',
    split(
      doc('Bathroom refit', [
        ['Labour, 3 days', '1,350'],
        ['Fixtures', '980'],
        ['Tiling', '620'],
        ['Total', '2,950'],
      ]),
      side(
        'Status',
        checks([
          ['Sent', 'Mon 9:02', 'done'],
          ['Signed', 'Mon 12:40', 'done'],
          ['Paid', 'Mon 12:44', 'done'],
        ]),
      ),
      '1.25fr 1fr',
    ),
  ),
  'home-property/customer-growth': win(
    'Lead inbox',
    '6 new',
    rows([
      ['Helen Brooks', 'Fence repair · web form', 'New', 'solid'],
      ['Victor Ng', 'Follow up today, 2 pm', 'Due', 'warn'],
      ['Grace Owusu', 'Quote sent 2 days ago', 'Waiting', 'grey'],
      ['Ian Moss', 'Garden design · phone', 'Won', 'ok'],
    ]),
  ),
  'home-property/project-tracker': win(
    'Roof replacement',
    'Week 2 of 3',
    steps([
      ['Strip', 'Done', 'done'],
      ['Repair', 'Done', 'done'],
      ['Membrane', 'Today', 'now'],
      ['Tiles', 'Next', ''],
      ['Sign-off', 'Planned', ''],
    ]) +
      split(
        roofPhotos,
        side('Change order', '<p class="sm">Replace 3 rafters</p>' + button('Client approved')),
      ),
  ),
  'home-property/call-catcher-ai': win(
    'Incoming call · 7:52 pm',
    'Answered',
    wave('00:48') +
      chat([
        ['them', 'Water is coming through my ceiling!'],
        ['me', 'Please shut off the main valve. What is your address?'],
        ['them', '22 Cedar Lane.'],
      ]),
    toast('bell', 'Urgent job · leak', 'Technician alerted'),
  ),
  'home-property/instant-quote-ai': win(
    'Quote from photos',
    'Human review',
    split(
      roofPhotos + '<p class="pill grey">2 photos analysed</p>',
      doc('First estimate', [
        ['Replace tiles', '640'],
        ['Seal flashing', '210'],
        ['Call-out', '90'],
        ['Total', '940'],
      ]) + button('Review and send'),
    ),
  ),
  'home-property/dispatch-ai': win(
    'Today’s route · Crew A',
    'Re-planned',
    split(
      routeMap([
        [22, 125],
        [90, 105],
        [130, 70],
        [172, 40],
      ]),
      rows([
        ['Burst pipe', 'Added 10:05'],
        ['Boiler check', 'Moved 11:30'],
      ]),
      '1.15fr 1fr',
    ),
    toast('pin', 'Emergency slotted in', 'Customers notified'),
  ),
  'home-property/review-follow-up-ai': win(
    'After the job',
    '4.9 average',
    stats([
      ['4.9★', 'Rating'],
      ['27', 'Reviews', '+9'],
      ['8', 'Repeat jobs'],
    ]) +
      chat([
        ['me', 'Hi Helen, how did the fence repair go?'],
        ['them', 'Brilliant, very tidy work!'],
      ]),
    toast('star', 'New 5-star review', 'From Helen Brooks'),
  ),

  'restaurants-food/order-online': phoneScreen(
    'Table 7',
    'Scan, order, pay',
    rows([
      ['Margherita', '11.50'],
      ['Green salad', '7.00'],
      ['Lemonade ×2', '8.00'],
    ]) + button('Pay 26.50'),
    toast('check', 'Order sent', 'To the kitchen'),
    toast('clock', 'Ready in 12', 'minutes'),
  ),
  'restaurants-food/reservations-and-tables': win(
    'Tonight’s floor',
    '48 covers',
    tiles([
      ['T1 · 2', '7:00 Moreno', 'solid'],
      ['T2 · 4', 'Free'],
      ['T3 · 2', '7:30 Gill', 'on'],
      ['T4 · 6', '8:00 Party', 'solid'],
      ['T5 · 4', 'Seated', 'on'],
      ['T6 · 2', 'Free'],
      ['T7 · 4', '8:15 Chow', 'solid'],
      ['T8 · 2', 'Free'],
      ['Bar · 5', 'Walk-ins'],
    ]),
    toast('check', 'Deposit held', 'Party of 6 at 8:00'),
  ),
  'restaurants-food/loyalty-and-subscriptions': phoneScreen(
    'Coffee pass',
    'Corner Café',
    stamps(6) + rows([['Monthly pass', 'Renews 1 Jan']]) + button('Show my code'),
    toast('star', '2 to go', 'Free drink'),
    toast('check', '+1 stamp', 'Just now'),
  ),
  'restaurants-food/kitchen-and-stock': win(
    'Prep and stock',
    'Friday',
    split(
      checks([
        ['Sourdough', '40 loaves', 'done'],
        ['Cake: Ava, 2-tier', 'Pickup 4 pm', ''],
        ['Croissants', '60 pieces', 'done'],
      ]),
      side(
        'Stock count',
        progress([
          ['Flour', 72, '36 kg'],
          ['Butter', 18, 'Low'],
          ['Eggs', 55, '120'],
        ]),
      ),
      '1.25fr 1fr',
    ),
  ),
  'restaurants-food/ai-host': win(
    'Phone booking · lunch rush',
    'Answering',
    wave('00:26') +
      chat([
        ['them', 'Table for four at one o’clock?'],
        ['me', '1:15 is free by the window. Shall I book it?'],
        ['them', 'Perfect.'],
      ]),
    toast('check', 'Booked: 4 at 1:15', 'Added to the floor plan'),
  ),
  'restaurants-food/custom-order-ai': win(
    'Message → cake order',
    'Draft',
    split(
      chat([
        ['them', 'hiii need a choc cake sat, 12 ppl, “Happy 30th Sam”'],
        ['me', 'Lovely! I have drafted your order.'],
      ]),
      doc('Order', [
        ['Flavour', 'Chocolate'],
        ['Serves', '12'],
        ['Pickup', 'Sat'],
        ['Deposit', '25'],
      ]) + button('Send deposit link'),
      '1fr 1fr',
    ),
  ),
  'restaurants-food/demand-ai': win(
    'Covers forecast',
    'This week',
    stats([
      ['164', 'Saturday covers', '+14%'],
      ['52', 'Loaves to bake'],
    ]) +
      bars([72, 80, 86, 102, 138, 164, 120], ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], 48),
    toast('bell', 'Prep more for Saturday', 'Local event nearby'),
  ),
  'restaurants-food/menu-marketing-ai': win(
    'Menu copy',
    'Suggestion',
    split(
      note([
        ['Before', 'Chicken burger with sauce.'],
        ['Suggested', 'Crispy buttermilk chicken, smoky house mayo, toasted brioche.'],
      ]) + button('Use this copy'),
      side(
        'Best sellers',
        progress([
          ['Burger', 92, '312'],
          ['Pasta', 64, '218'],
          ['Tart', 41, '139'],
        ]),
      ),
      '1.35fr 1fr',
    ),
  ),
};
