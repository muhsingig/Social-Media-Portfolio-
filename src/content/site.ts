/* =====================================================================
   EVERYTHING THE SITE SAYS LIVES IN THIS FILE.

   How to edit it safely
   - Change only the words between 'quotes' or `backticks`.
   - If your sentence has an apostrophe, keep it inside "double quotes" or `backticks`.
   - Keep the commas at the ends of lines.
   - Run "npm run check" afterwards. It tells you if something is missing.

   In this order:
     1. person        name, title, links
     2. chatter       what each character says when you tap its face
     3. messages      Say it six ways
     4. situations    The reply room
     5. brands        The six brands and their case studies
     6. wall          One month of content
     7. about         Gossip, bio, career, services, tools, languages
     8. contact       The blank envelope
     9. testimonials  Hidden until real ones exist

   Everything with  sample: true  is INVENTED and shows a small "Sample" tag.
   ===================================================================== */
import type { Brand, Line, Message, Situation, Testimonial, VoiceId, WallPiece } from './types';

/* 1. PERSON ----------------------------------------------------------- */
export const person = {
  name: 'Kiran Sathe',
  title: 'Social Media Manager',
  pitch: 'Every brand can post. I make them worth talking to.',
  /** One plain sentence, for people in a hurry. */
  plain: 'I give brands a voice, plan and make their content, and make sure their people get an answer.',
  email: 'hello@example.com',
  /** Digits only with country code, for example '919800000000'. Leave empty to hide WhatsApp. */
  whatsapp: '',
  city: 'Mumbai',
  /** The link is hidden while it is '#'. Put the full address here, starting with https:// */
  instagram: '#',
  linkedin: '#',
  lookingFor: 'Open to full-time roles and freelance work',
  /** The three brands shown on the one-page quick version, strongest first. */
  quick: ['chugli-chai', 'fairly-national-bank', 'do-din-laundry'],
  /** The public web address. Needed for link previews. */
  url: 'https://social-media-portfolio-tau.vercel.app',
};

/* 2. CHATTER ---------------------------------------------------------- */
/** The first thing each one shouts in the opening. Keep these very short. */
export const opening: Record<VoiceId, string> = {
  kettle: 'So guess who fell in the chai',
  bank: 'What is up, account holders',
  sneaker: 'wait wait ok go go go',
  suitcase: 'Goa. Again.',
  palette: 'Look at me.',
  peg: 'That was us.',
};

/** Who notices the visitor, and what they say. */
export const hush = { who: 'kettle' as VoiceId, text: "Shh. Someone’s here." };

/** Once the opening is over, somebody explains that the faces can be tapped. */
export const nudge = { who: 'bank' as VoiceId, text: 'You may press us. It is allowed. I checked.' };

/** At least eight lines each. */
export const chatter: Record<VoiceId, Line[]> = {
  kettle: [
    { text: 'So the biscuit fell in. Third time this week. I think it wants to.', face: 'smug' },
    { text: "So someone just said ‘chai peene chalein?’ at 3:10. Arre. It’s never about the chai.", face: 'smug' },
    { text: "Flat 302 bought a treadmill. It came up in the lift. It’s not been discussed since.", face: 'smug' },
    { text: "Don’t turn around. It’s the lid and the strainer. Together. In broad daylight.", face: 'shocked' },
    { text: "Somebody microwaved their chai. I’m not naming names. I’m just going to look at Accounts for a while.", face: 'shocked' },
    { text: "The office plant knows more than HR. And it’s thirsty, so it’ll talk.", face: 'smug' },
    { text: "Two people went to ‘get water’ at the same time. The water is right here. I would know.", face: 'smug' },
    { text: 'The ginger walked in late and now the milk is being very polite.', face: 'listening' },
  ],
  bank: [
    { text: 'I am chill. I have been chill since 1931. There is a certificate.', face: 'smug' },
    { text: 'That outfit is fire. Kindly note the nearest exit.', face: 'smug' },
    { text: 'I skateboard now. By this I mean I own a skateboard. It is in a locker.', face: 'smug' },
    { text: 'Let us hang out. Monday to Friday, 10 to 4, lunch 1 to 2.', face: 'talking' },
    { text: 'My password is my birthday. This is a joke. Never do this. I could not sleep after writing it.', face: 'shocked' },
    { text: 'I dropped a beat. It has been handed in at the counter and may be collected with ID.', face: 'talking' },
    { text: "Someone called me ‘bro’ on Tuesday. I have had it framed.", face: 'smug' },
    { text: 'We put one earring on the ATM. Compliance is reviewing it.', face: 'sulking' },
  ],
  sneaker: [
    { text: "race you to the bottom of this page, go, i said go, why are you reading", face: 'talking' },
    { text: "my lace is open, don’t tell me, if i look down we lose four seconds", face: 'shocked' },
    { text: "they said ‘bas do minute’, i actually took two, nobody was ready", face: 'talking' },
    { text: 'i took the stairs, then i took them again, they were good stairs', face: 'smug' },
    { text: "wait there’s a lift, there was a lift this whole time", face: 'shocked' },
    { text: "is it a run if it’s for the last samosa, yes, personal best actually", face: 'smug' },
    { text: "i had a whole speech but i finished it before you got here, you’d have loved it", face: 'smug' },
    { text: "someone said ‘take your time’, i took it, it’s mine now, bye", face: 'smug' },
  ],
  suitcase: [
    { text: 'I have been to Goa fourteen times. I have seen the wardrobe.', face: 'quiet' },
    { text: 'Somebody packed an iron. In case.', face: 'sulking' },
    { text: 'They left me on the platform for an hour. It was the best part of the trip.', face: 'smug' },
    { text: 'The sticker says Fragile. That was two owners ago. I have not corrected it.', face: 'quiet' },
    { text: 'Sunrise point is at five. I will be in the room, being furniture.', face: 'sulking' },
    { text: 'Nine shoes. Not nine pairs. Nine.', face: 'shocked' },
    { text: 'One of my wheels has given up. I respect it.', face: 'quiet' },
    { text: "You said ‘just the weekend’. I know what a weekend weighs.", face: 'sulking' },
  ],
  palette: [
    { text: "You may look. That’s what I’m for.", face: 'smug' },
    { text: 'I caught my reflection this morning and honestly we were both moved.', face: 'smug' },
    { text: 'They asked me to blend in. I assume they were speaking to someone else.', face: 'smug' },
    { text: "Somebody looked at me under a tube light. I’ve asked for a retrial.", face: 'shocked' },
    { text: 'Someone put me in the background of a selfie. There is no background with me in it.', face: 'shocked' },
    { text: 'I was left open on the dresser all day. Nobody got to work on time. I understand.', face: 'smug' },
    { text: "The other bottle says ‘shake before use’. I’d like to see anyone try.", face: 'sulking' },
    { text: 'The wedding was lovely. I was in eleven hundred photographs. There was also a couple.', face: 'smug' },
  ],
  peg: [
    { text: "The sign says two days. It’s four. It has always been four.", face: 'quiet' },
    { text: "Your button was loose. We sewed it. You didn’t notice. Fine.", face: 'talking' },
    { text: "We lost a sock. We’re not going to say ‘misplaced’. Lost.", face: 'quiet' },
    { text: 'The shop next door is cheaper. Also fine.', face: 'listening' },
    { text: "‘Dry clean only’ is often a lie. We charged you anyway. In 2019. Come get your ₹80.", face: 'talking' },
    { text: 'You left ₹500 in the kurta. Here is ₹500.', face: 'listening' },
    { text: "We don’t have a secret process. It’s soap.", face: 'quiet' },
    { text: "Free delivery isn’t free. It’s Raju. Raju is paid. It’s in the price.", face: 'talking' },
  ],
};

/* 3. SAY IT SIX WAYS -------------------------------------------------- */
export const messages: Message[] = [
  {
    id: 'stock', plain: "We’re out of stock",
    says: {
      kettle: "So the masala chai is finished. All of it. And I’m not saying Flat 302 bought fourteen boxes, I’m saying look who’s suddenly having people over.",
      bank: 'We are fresh out of cheque books, legends. The next batch drops on Thursday. (Here, “drops” means arrives by courier and is signed for.)',
      sneaker: 'size 8 is gone, gone gone, it was here, you blinked, back on friday, be faster than you were just now',
      suitcase: 'The hill cottage is fully booked. Nobody there has moved since Friday. Good for them.',
      palette: "I have sold out. I’d love to act surprised, but I’ve seen me.",
      peg: "No hangers. We have 214 shirts and a nail.",
    },
  },
  {
    id: 'rain', plain: "It’s raining",
    says: {
      kettle: "It’s raining, the pakoras know it’s raining, and someone just said ‘only half a cup for me’. Guess how that’s going.",
      bank: "It is raining. We have been saying ‘save for a rainy day’ for ninety-five years. I am trying not to look pleased.",
      sneaker: "puddle, puddle, ok that one was a lake, keep going, we’re already wet",
      suitcase: 'It is raining on the sea view. So now it is just sea. Everywhere.',
      palette: 'Rain. The whole city has become one enormous mirror, and people still ask why I love Mumbai.',
      peg: "It’s raining. Nothing is dry. Nothing will be dry. Don’t come.",
    },
  },
  {
    id: 'app', plain: 'Our app is down',
    says: {
      kettle: "The app’s down, and IT has stopped making eye contact. Nobody’s telling me anything, which means it’s good. I’ve sent biscuits.",
      bank: 'The app is down. Your money is not affected. Branches are open and the ATMs are working. I will be cool again when it is fixed.',
      sneaker: "app’s down so we’re running the orders over ourselves, ok not all of them, ok some of them, which street",
      suitcase: 'The app is down. It is lying down. I have never felt closer to it.',
      palette: "The app is down, so you can’t see me. I can’t imagine what you’re going through.",
      peg: "The app is Raju’s phone. It went in with the whites.",
    },
  },
  {
    id: 'price', plain: 'We raised our prices',
    says: {
      kettle: "Come closer. The cup’s gone from twelve to fifteen. The milk started it. Then the ginger saw the milk getting away with it, and, well.",
      bank: 'Locker rent goes up 4% on 1 April. I wanted to announce this with a guitar. I was advised not to.',
      sneaker: "it’s two hundred more, said it fast so it doesn’t hurt, better sole, jump on it, see, ok done, bye",
      suitcase: 'The night train costs more now. It is still slower than the plane. You are paying for the lying down. I would.',
      palette: "I now cost ₹200 more. The pigment went up. My opinion of myself stayed where it was. There’s no room above it.",
      peg: 'Shirts were ₹20. Now ₹25. Soap costs more. Also we want a fan.',
    },
  },
  {
    id: 'late', plain: 'Your order is late',
    says: {
      kettle: "Your parcel’s late, and I know exactly where it is. It’s at the neighbour’s. They’ve had it since Tuesday. They’ve been ‘meaning to mention it’.",
      bank: 'Your cheque book is fashionably late. I have just been told this is not a recognised delivery status. It arrives on Wednesday.',
      sneaker: "it’s late and i’m so annoyed, i offered to carry it, they sent a van, a van, in this traffic, tomorrow, i promise",
      suitcase: 'Your ticket is late. That is our doing, not the railway’s. You will have it by six. I am sorry. I mean that.',
      palette: "Your order is late. It’s our fault, and for once I have nothing to add. It leaves tomorrow, and your delivery charge is coming back to you.",
      peg: "Your shirt is late. It was ready Monday. It’s been hanging here. We thought you knew.",
    },
  },
  {
    id: 'hiring', plain: "We’re hiring",
    says: {
      kettle: "We’re hiring! The last person left because… no. No, I shouldn’t. Come for the interview, I’ll tell you there.",
      bank: 'We are looking for a rockstar. By this we mean a clerk. Some rock experience is fine.',
      sneaker: "need one person, fast, the job’s also fast, can you start, have you started, you’re late",
      suitcase: 'We need a night manager. You would be awake so that I do not have to be. It is a noble profession.',
      palette: "We’re hiring someone to stand near me and say ‘wow’ at natural intervals.",
      peg: "Need one person for ironing. It’s hot. It’s boring. Lunch is good. ₹18,000, paid on the 1st.",
    },
  },
  {
    id: 'closed', plain: "We’re closed tomorrow",
    says: {
      kettle: "We’re shut tomorrow. Family function. Two uncles aren’t speaking and someone’s put them at the same table. I’m going early.",
      bank: 'Party at mine tomorrow! It is not a party. It is a bank holiday under the Negotiable Instruments Act.',
      sneaker: 'closed tomorrow, rest day they said, i said what do you do on it, they said rest, i said ok but where',
      suitcase: 'Closed tomorrow. I will be under the bed. Do not pack me.',
      palette: "Closed tomorrow. It’ll be just me and the mirror. We have a lot to catch up on.",
      peg: "Closed tomorrow. It’s not a festival. We’re tired.",
    },
  },
  {
    id: 'monday', plain: 'Happy Monday',
    says: {
      kettle: "Monday, and Accounts came in wearing Friday’s shirt. I’ve poured him a large one.",
      bank: "Happy Monday, squad. I said ‘squad’ in the board meeting. There is now a second board meeting.",
      sneaker: "monday, love it, everybody up, why is nobody up, it’s 5am, that’s late",
      suitcase: 'It is Monday. I am still packed from the weekend. Let us leave it that way.',
      palette: 'Monday needed something to look at. I came in early.',
      peg: "It’s Monday. We open at nine. Nine-twenty.",
    },
  },
];

/* 4. THE REPLY ROOM --------------------------------------------------- */
/** serious: true makes the characters and the sound go quiet. */
export const situations: Situation[] = [
  {
    id: 'berth', serious: true, brand: 'suitcase',
    setting: 'A comment on a holiday photo from Late Checkout, the slow-train company. 7:40 in the morning.',
    comment: "We booked two lower berths because my mother can’t climb. You gave us two uppers. I called for three hours and nobody picked up. She sat up the whole night. Never again.",
    choices: [
      { reply: 'We are sorry for the inconvenience caused. Kindly DM us your booking ID.', then: 'They’ve already spent three hours chasing you. This asks them to chase you some more.' },
      { reply: 'Berths are allotted by the railway, so unfortunately this was out of our control.', then: 'It may even be true. But they paid you, and nobody answered the phone. That part was in your control.' },
      { reply: 'At least somebody on that train was awake.', then: 'This is exactly how the suitcase talks, and exactly when it must not. The voice is for good days.' },
      { reply: 'Say what went wrong, say sorry for it, and message them first.', then: 'Yes. They shouldn’t have to do one more thing.' },
    ],
    mine: {
      reply: "You asked for two lower berths and got two uppers, and then nobody answered the phone for three hours. Your mother sat up all night. I’m sorry. I’ve just messaged you, and Farah from bookings is ringing you now, so you don’t have to chase us again. Kiran, for Late Checkout",
      why: "It repeats what happened in plain words, so they know a person read it. No joke, no character, a real name at the end. Everyone else reading learns what we do when we’re wrong.",
      next: ['Before replying, find the booking and the call log. It takes two minutes.', 'Check the berths for the journey home.', 'Message them first, with what we already know, so nobody has to repeat it all.', 'Farah rings straight away, with permission to refund the berth on the spot.', 'Pause the cheerful post due at eleven.', "Two days later, ask how their mother is. Don’t ask them to edit the comment.", 'Tell the team why the phone rang out for three hours. That’s the real problem.'],
    },
  },
  {
    id: 'troll', serious: false, brand: 'palette',
    setting: 'A stranger, under a Dekho Mujhe launch post. No order history. The same comment is under two other make-up brands today.',
    comment: 'lol who pays 1200 for coloured dust',
    choices: [
      { reply: "Hi! We’re sorry you feel that way. Our formula uses triple-milled pigments and…", then: 'Now you’re defending dust to someone who has already left.' },
      { reply: 'People with taste. You should try it.', then: 'It feels good for a minute. Then it’s a fight, and your customers are standing in the middle of it.' },
      { reply: 'Delete it.', then: 'It’s rude about a product, not a person. Deleting it makes it more interesting than it was.' },
      { reply: 'One good line, in character, then walk away.', then: 'Yes. Answer for the people watching, not for the person who wrote it.' },
    ],
    mine: {
      reply: 'Pressed dust. Please. I have a hinge.',
      why: 'The comment was rude about the make-up, so the make-up can answer. It laughs at itself, it insults nobody, and it leaves nothing to push against.',
      next: ['Don’t reply a second time, whatever comes back.', 'If it turns on another customer, hide the comment and check they’re all right. That’s a different situation.', 'If real customers start asking about the price, answer them properly. That’s a real question.'],
    },
  },
  {
    id: 'joke', serious: false, brand: 'peg',
    setting: 'A regular customer, under a photo of ironed shirts from Do Din Laundry.',
    comment: "you’ve had my shirt so long it must be on the payroll by now",
    choices: [
      { reply: 'Haha, good one! We value your patience.', then: 'They served you a perfect joke and you gave them a receipt.' },
      { reply: "It’s on the payroll, it has a provident fund, it’s getting married in June, it’s our best employee…", then: 'The first joke was enough. The other three are you enjoying yourself.' },
      { reply: 'Answer the joke, then go and find the shirt.', then: 'Yes. Every joke about being late is also a message about being late.' },
      { reply: 'Sorry for the delay! Please share your bill number.', then: 'Correct, and a bit sad. They came to play.' },
    ],
    mine: {
      reply: 'We checked. It isn’t. It’s been ready six days. We should have rung. Raju wants to know if it can do Sundays.',
      why: 'It stays honest, it stays short, and the joke is on the shop. The customer still has the best line in the thread, which is how it should be.',
      next: ['Ring the shop. Six days is six days. Find out why nobody called.', 'Raju takes it over that evening, no charge.', 'Ask the shop to call people on the day things are ready. Post about that, because now it’s true.'],
    },
  },
  {
    id: 'question', serious: false, brand: 'sneaker',
    setting: 'The launch of Jaldi’s children’s sizes. There are 412 comments, nearly all of them just excited. This one has been there for two days. Nobody has answered.',
    comment: 'does the wide fit go over an ankle brace? my son is 11 and every shoe page ignores this question',
    choices: [
      { reply: "yes!! it’s super roomy, you’ll love it", then: 'You don’t know that. If you’re wrong, an eleven-year-old finds out for you.' },
      { reply: 'please check our size guide, link in bio', then: 'The size guide doesn’t mention braces. They’ve read it.' },
      { reply: 'Leave it. It is one comment out of 412.', then: 'It’s the only one of the 412 that needs you.' },
      { reply: 'Find out, then answer in public, including what you don’t know.', then: 'Yes. They’re asking for every parent who gave up asking.' },
    ],
    mine: {
      reply: "sorry this sat here for two days. the honest answer is we don’t know yet. the insole lifts out, which gives him about 4 mm, but we’ve never tried it with a brace. we’re testing two on wednesday and i’ll reply right here, whichever way it goes. please ask whoever fitted the brace, too. and if you order and it doesn’t fit, we collect it free",
      why: 'The sneaker slows down and even uses full stops. It says what we know, what we don’t, and when we will. In public, because other parents are looking for the same answer.',
      next: ['Ask the product team to try it with two real braces, and film it.', 'Reply on Wednesday, even if the answer is no.', 'Add the measurement to the size guide, so nobody has to ask again.', 'Look through old comments for other questions we missed.'],
    },
  },
  {
    id: 'news', serious: true, brand: 'kettle',
    setting: 'Not a comment this time.',
    comment: "It is 9:50 in the morning. There has been a terrible accident, and people have died. The news is still coming in. Chugli Chai has a post going out at ten: ‘So who’s having the worst Monday?’",
    choices: [
      { reply: "Let it go out. It isn’t about the news.", then: 'Everyone will read it next to the news. It’ll be about the news.' },
      { reply: 'Swap it for a condolence card with our logo on it.', then: 'Ask who that’s for. A tea brand has nothing to add today, and a logo makes grief look like an ad.' },
      { reply: 'Pause everything.', then: 'Yes. All of it, on every account, before thinking about anything else.' },
      { reply: 'Post it at six instead, when things have calmed down.', then: 'They will not have calmed down by six for the people it happened to.' },
    ],
    mine: {
      reply: null,
      why: "Nothing goes out. Nobody needs to hear from a tea brand on a day like that. The only reason to post is having something people can use, and we don’t.",
      next: ['9:51. Pause every scheduled post, for every brand I look after. Bank fraud and service notices stay on.', '9:52. Check on the team. Someone may have family there.', '9:55. Ring the two people who run the ads. Those stop too.', '10:00. One message to every client: what’s paused, and that they don’t need to do anything.', 'All day. Keep answering customers, quietly and out of character.', 'Late Checkout is the exception. If travellers are affected, it shares the official helpline and nothing else.', 'Next morning. Decide together when to come back. Come back plainly, without announcing it.'],
    },
  },
];

/* 5. THE BRANDS -------------------------------------------------------
   To replace a sample: change the words, set sample: false, and put the real
   pictures or videos in /public/work/<slug>/ using each post's id as the file name.
   To add a real brand WITHOUT a character: copy one block and delete the "character" line.

   Results: always give the platform, the period, how it was worked out, and whether it was
   organic, paid or both. If you don't know a number, leave it out and say so in "leftOut".
   Official meanings, checked 30 December 2026:
     Instagram  views = times played or displayed, repeats included. reach / viewers = different accounts.
                Instagram does not publish an engagement rate, so say which formula you used.
     YouTube    views count from the first frame since 24 August 2026. The older, stricter count is
                now called "engaged views", and average view duration is based on it.
     LinkedIn   engagement rate = (clicks + reactions + comments + reposts) ÷ impressions.
   ------------------------------------------------------------------- */
export const brands: Brand[] = [
  {
    slug: 'chugli-chai', character: 'kettle', name: 'Chugli Chai', sample: true,
    trade: 'Food. Packed masala chai and three tea stalls in Pune',
    colour: '#FF7A1A', ink: '#1B1420',
    platforms: 'Instagram, YouTube Shorts', year: '2026', role: 'Strategy, writing, community, reporting',
    headline: 'Typical shares per Reel went from 14 to 312 in six months',
    hello: "So officially I make chai. Unofficially, I was in the room.",
    usedTo: "I used to post ‘Chai is an emotion’. Meanwhile there was a breakup happening right next to me, and I said nothing.",
    asides: {
      before: "I kept the old posts. (Don’t tell them I kept the old posts.)",
      people: "I know all of these people. I know what they had for lunch.",
      sheet: 'You did not get this from me.',
      flop: "We don’t talk about this. So what happened was…",
      result: 'And THEN guess what.',
    },
    before: {
      problem: 'Twenty-one festival greetings in six months. Five people approved every caption, and it showed. Comments were turned off on four posts because someone had once been rude about sugar.',
      numbers: ['14 shares on a typical Reel', '31 new followers a month, after unfollows', 'Two days to answer a comment, if anyone did'],
    },
    people: {
      who: 'People aged 24 to 40 in Pune and Mumbai offices, who stop for chai at about eleven and again at four.',
      cared: 'Each other. They were already sending small, harmless office gossip to one friend all day long. We didn’t need to start a conversation. We needed to be worth forwarding into one.',
    },
    sheet: {
      always: ['Starts in the middle of the story', 'Gossips about small, silly things', 'Leaves the best part for you to say'],
      never: ['Names a real person', 'Says chai is an emotion', 'Asks you to tag a chai lover'],
      bad: "Chai is not just a drink, it’s an EMOTION! Tag a friend who can’t start the day without it!",
      good: "Somebody in this office has been putting the milk in first. I’m not saying anything. I’m just leaving this here, near the milk.",
    },
    posts: [
      { id: 'flat-302', format: 'Reel', title: 'Flat 302', alt: 'A block of flats at night, cut from paper. Six windows are lit. In one, shirts are drying on a treadmill. A steaming cup sits in another.', caption: "Flat 302 bought a treadmill. It’s holding up beautifully. So are the shirts.", why: 'The first of a series. You watch from across the road, so you’re in on it. It was made to be sent to one friend, and it was our most shared Reel that month.' },
      { id: 'who-said-it', format: 'Carousel', title: 'Everyone in this packet knows each other', alt: 'A family tree of spices drawn like a crime board: ginger, cardamom, clove and pepper joined by red thread.', slides: ['Ginger and Clove, far apart. The red thread between them has snapped. It reads: you couldn’t get a cardamom between them. Now they don’t even steep together.', 'A full glass of chai. It reads: And Milk? Milk doesn’t live here. Just visiting. Every day. At eleven.'], caption: 'Ginger and clove used to be close. Swipe, but quietly.', why: 'It explains what is in the blend without a list of ingredients. Saved more than anything else that month.' },
      { id: 'half-a-cup', format: 'Post', title: 'Half a cup', alt: 'Three glasses of chai in a row, each fuller than the last, under the words: only half a cup for me.', caption: 'A lie in three parts.', why: 'Everybody says it and nobody means it. No product shot, no price, one true thing.' },
      { id: 'biscuit', format: 'Story', title: 'The biscuit fell in', alt: 'A large round biscuit sinking into a glass of chai, with two answers to choose from: rescue, or respect.', caption: 'Rescue, or respect?', why: 'A question that takes one second to answer and starts an argument that lasts all day.' },
    ],
    threads: [
      { note: 'Four days later she came back to report.', turns: [
        { who: 'them', text: 'my sister forwards me these with no message. i know what she is saying' },
        { who: 'brand', text: 'And what are you forwarding back? Be specific.' },
        { who: 'them', text: 'nothing yet' },
        { who: 'brand', text: 'Arre. Nothing is also a message.' },
      ] },
      { note: 'It turned out there was a real one.', turns: [
        { who: 'them', text: 'wait. we LIVE in flat 302. we have a treadmill. WHO TOLD YOU' },
        { who: 'brand', text: "I can’t reveal my sources. Is it the one with the blue towel?" },
        { who: 'them', text: '…green. but how do you know there is a towel' },
      ] },
    ],
    flop: {
      title: 'Chugli Hour',
      what: 'We ran a live gossip session at nine on a Thursday. Seven people came. Two of them were us. One was the founder’s uncle, asking about his order, on camera, for some time.',
      number: '7 people at its busiest',
      lesson: 'People will happily overhear gossip. Ask them for theirs with a camera on and they remember a meeting. In a Story reply, they tell you everything.',
      next: 'So we stopped inviting people in and gave them a window to look through instead. That became Flat 302.',
    },
    results: [
      { what: 'Shares on a typical Reel', before: '14', after: '312', platform: 'Instagram', period: 'Sep 2025 to Feb 2026 (26 Reels), against Mar to Aug 2026 (48 Reels)', formula: 'The middle value of “shares” across every Reel, read 30 days after posting', traffic: 'organic' },
      { what: 'Time to answer a comment', before: '2 days', after: '3 hr', platform: 'Instagram', period: 'The same months', formula: 'The middle value of the time to our first reply, by the clock, for comments that asked something', traffic: 'organic' },
      { what: 'Net new followers in six months', before: '186', after: '9,640', platform: 'Instagram', period: 'The same months. From 4,310 followers in all to 13,950', formula: 'Follows minus unfollows', traffic: 'organic' },
      { what: 'Online orders a month from social', before: '44', after: '158', platform: 'Instagram and YouTube', period: 'A monthly average over the same months', formula: 'Orders from the tagged link in our profile, counted in the shop’s own system', traffic: 'organic' },
    ],
    leftOut: 'We posted nearly twice as many Reels, and in July it rained and everybody wanted chai. That explains some of the followers and orders. It doesn’t explain shares on a single Reel, but having three times the followers explains part of that.',
    part: { mine: ['Strategy', 'Writing', 'Community', 'Reporting'], others: 'About a day and a half a week, for six months. A freelance illustrator drew and animated the windows. The founder’s team shot the stall videos, and answered comments on the days I wasn’t there, from the same voice sheet.' },
  },
  {
    slug: 'fairly-national-bank', character: 'bank', name: 'Fairly National Bank', sample: true,
    trade: 'Finance. A co-operative bank with nineteen branches, founded in 1931',
    colour: '#BFE8D2', ink: '#1B1420',
    platforms: 'Instagram, LinkedIn', year: '2025 to 2026', role: 'Strategy, writing, community, reporting',
    headline: 'First reply in 42 minutes, 9 to 7. It used to take 19 hours',
    hello: 'What is up. I am a bank. I keep your money in a room, and at night I think about it.',
    usedTo: "I used to post ‘Happy Independence Day to all our customers’. In March. It had been scheduled.",
    asides: {
      before: 'This section has been approved for embarrassment.',
      people: 'My people. Kindly do not tell them I said that.',
      sheet: 'I have signed all three copies.',
      flop: 'I have been asked to laugh along. Ha. Ha.',
      result: 'Numbers. I know these guys.',
    },
    before: {
      problem: 'Interest rates in eight-point type, and greetings for festivals, some on the right day. Customers used the comments to report blocked cards and were answered the next afternoon.',
      numbers: ['19 hours to a first reply', '1.2% engagement rate on LinkedIn', '38,000 accounts reached a month on Instagram'],
    },
    people: {
      who: 'Two groups. Customers over 45 who trust the branch, and their grown-up children, who set up the app for them.',
      cared: 'Not being tricked. Both groups were worried about fraud calls, and both were tired of being talked to like a leaflet.',
    },
    sheet: {
      always: ['Tries to be cool, then explains itself', 'Stops joking when money is missing', 'Says exactly what it will never ask you for'],
      never: ['Jokes about debt', 'Uses slang correctly', 'Asks for a number in public'],
      bad: 'Beware of fraudulent calls! Customers are advised not to share OTP with any person. Stay alert, stay safe!',
      good: 'That was not us. We will never ring you and ask for a code. We already have enough numbers. If somebody does, hang up on them. It will feel amazing.',
    },
    posts: [
      { id: 'circular-47', format: 'Post', title: 'Circular No. 47: Vibes', alt: 'An official bank circular with an engraved border. The subject line reads: Vibes, revised. Three clauses follow, stamped Approved.', caption: 'Please find attached the vibe. It is effective from Monday.', why: 'The bank is funniest in its own clothes. We kept the letterhead and changed only the subject.' },
      { id: 'we-did-not-call', format: 'Post', title: 'It was not us', alt: 'An old telephone with its cord cut, drawn in fine engraved lines, under the words: it was not us.', caption: 'A full list of the times we have rung you for an OTP. The list is empty. If you have already told somebody a code, ring 1930 first, then us.', why: 'The most useful thing a bank can say, made short enough to send to a parent. It was saved 1,940 times.' },
      { id: 'locker-tour', format: 'Reel', title: 'Welcome to my crib', alt: 'A long wall of numbered steel lockers. One door is open and there is a skateboard inside.', caption: 'It is a room of lockers. Thank you for coming.', why: 'Shot in the real locker room, with the real manager, who asked to do a second take and was right.' },
      { id: 'rate-my-pen', format: 'Story', title: 'Rate my pen', alt: 'A ballpoint pen on a bead chain, drawn very large, like a prize.', caption: 'It is on a chain. That is how you know I care.', why: 'Everyone in India has fought with this pen. It did well as a Reel, so we asked for marks out of ten. The replies were better than the post.' },
    ],
    threads: [
      { note: 'Under Circular No. 47.', turns: [
        { who: 'them', text: 'are you ok' },
        { who: 'brand', text: 'I am a bank. I am required to be.' },
      ] },
      { note: 'The voice stops when it should, and Nadia moved it to a phone call. From comment to working card took 26 minutes.', turns: [
        { who: 'them', text: 'very funny page but my card has been blocked for two days' },
        { who: 'brand', text: "That isn’t funny, and I’ll stop. Please don’t post any card details here, or send them in a message. Ring the number on the back of your card. Nadia from our branch team is waiting for your call. She won’t ask for your PIN. Nobody should." },
        { who: 'them', text: 'sorted. thank you nadia' },
      ] },
    ],
    flop: {
      title: 'The bank did a rap',
      what: 'Ninety seconds, about updating your documents. There was a hired jacket. There was a drone. The chairman’s nephew produced it, and the whole room said it was brilliant, which should have been the warning.',
      number: '2.1 seconds watched, out of 90',
      lesson: 'The bank is lovable because it’s trying to be cool with what it has in the building. Give it a budget and it’s just a bank with a budget.',
      next: 'The next Reel was a pen on a chain. Eleven seconds, no jacket. People watched 6.4 of them, and it cost nothing.',
    },
    results: [
      { what: 'Time to a first human reply', before: '19 hr', after: '42 min', platform: 'Instagram and LinkedIn', period: 'Apr to Jun 2025, against Jan to Mar 2026', formula: 'The middle value from a public question to our first reply, by the clock, for questions asked Monday to Saturday, 9 to 7. 286 questions, then 540', traffic: 'organic' },
      { what: 'Engagement rate', before: '1.2%', after: '4.3%', platform: 'LinkedIn', period: 'The same months', formula: '(Clicks + reactions + comments + reposts) ÷ impressions', traffic: 'organic' },
      { what: 'Accounts reached a month, without ads', before: '38,000', after: '141,000', platform: 'Instagram', period: 'A monthly average over the same months', formula: 'Different accounts that saw anything we posted, as estimated by Instagram, leaving out anyone who only saw an ad. With the ads, at ₹40,000 a month, it was 231,000. Before, there were no ads', traffic: 'organic' },
    ],
    leftOut: 'How many new accounts this opened. The bank couldn’t share it.',
    part: { mine: ['Strategy', 'Writing', 'Community', 'Reporting'], others: 'For a year: two days a week until December, then one. Nadia and one colleague at the branch desk answered with me, from the same voice sheet. An in-house designer drew the circulars. A small film crew shot the locker room. The bank’s marketing team ran the ads. Compliance read everything, and improved some of it.' },
  },
  {
    slug: 'do-din-laundry', character: 'peg', name: 'Do Din Laundry', sample: true,
    trade: 'Small local business. One laundry, near Matunga station',
    colour: '#FFE27A', ink: '#1B1420',
    platforms: 'Instagram, WhatsApp', year: '2026', role: 'Everything except the ironing',
    headline: '61 new customers in five months, with no advertising',
    hello: 'We wash clothes. We give them back. Mostly the right ones.',
    usedTo: 'We used to post nothing. Before that, one photo of the shutter. It was closed.',
    asides: {
      before: 'All true.',
      people: 'We know them by their collars.',
      sheet: "It’s one page. It was free.",
      flop: 'That was us. No. That was Kiran.',
      result: '61. We counted on paper.',
    },
    before: {
      problem: 'A good laundry that nobody new knew about, between two newer ones with apps. It had 188 followers, of whom about forty were related to the owner.',
      numbers: ['188 followers', '1 post, of a closed shutter', 'About 4 new customers a month'],
    },
    people: {
      who: 'People living within a fifteen-minute walk. Nobody sends a shirt to Matunga from Thane.',
      cared: 'Whether we would lose something, and whether we would say so. Every laundry in the city promises perfect. Nobody believes it.',
    },
    sheet: {
      always: ['Gives the real day it will be ready', 'Says it first when we lose or spoil something', 'Uses the shortest words there are'],
      never: ['Promises a stain will come out', 'Says “premium”', 'Shows a customer’s clothes without asking'],
      bad: 'Experience premium garment care with our advanced fabric technology! Your satisfaction is our priority!',
      good: "It’s haldi. It won’t come out. We’ll wash it anyway if you want. ₹40.",
    },
    posts: [
      { id: 'stains', format: 'Post', title: 'Stains we have lost to', alt: 'A hand-painted list in blue on yellow. Haldi, 37. Ink, 12. Paan, 9. Lipstick, 1.', caption: 'Updated monthly.', why: 'It took an afternoon and one tin of paint. A laundry that admits this is a laundry you trust with a silk sari.' },
      { id: 'one-sock', format: 'Post', title: 'Lost: one sock', alt: 'A missing-person poster for a grey striped sock.', caption: 'Left foot. Last seen Tuesday. That was us.', why: 'A real sock. Fourteen people messaged to say it was theirs. It was nobody’s.' },
      { id: 'one-shirt', format: 'Reel', title: 'How we iron a shirt', alt: 'A flat iron crossing a blue shirt from above, leaving a smooth stripe behind it.', caption: 'Collar, cuffs, sleeves, front, back. 94 seconds. He has done about 300,000.', why: 'One fixed camera and one man who is very good at something. No music. Longer than anybody advises.' },
      { id: 'todays-wait', format: 'Story', title: 'Today’s wait', alt: 'A laundry tag that reads: today, four days. The printed word two has been crossed out.', caption: 'The name says two. It is four. नाम दो दिन, काम चार दिन.', why: 'Posted every morning, on Instagram and as the shop’s WhatsApp status. It saves the shop about ten phone calls a day.' },
    ],
    threads: [
      { note: 'This is the whole strategy, in one reply.', turns: [
        { who: 'them', text: 'why would you POST that you lost a sock' },
        { who: 'brand', text: 'Because we lost it.' },
      ] },
      { note: 'She has been a customer since.', turns: [
        { who: 'them', text: 'can you get red wine out of a white kurta' },
        { who: 'brand', text: 'Maybe. Half the time. Bring it today, not Sunday. If it stays we won’t charge.' },
        { who: 'them', text: 'the place near my house said 100% guaranteed' },
        { who: 'brand', text: 'Then go there. If it doesn’t work, come here.' },
      ] },
    ],
    flop: {
      title: 'Monsoon Mega Sale',
      what: 'It rained for nine days, nobody came, and I got nervous. I made an offer. Fifty per cent off, in a yellow star, with an exclamation mark. Three people came. Two of them only wanted to check whether the page had been hacked.',
      number: '3 customers, 2 of them worried',
      lesson: 'This one was me, not the client. I had written a voice people believed, and then I shouted over it.',
      next: 'We posted: “There is no sale. That was Kiran.” It’s still the most shared thing on the page.',
    },
    results: [
      { what: 'New customers who came because of a post', before: '0', after: '61', platform: 'The shop’s notebook', period: 'Mar to Jul 2026. Before that the page was one photo of a closed shutter', formula: 'The owner asked every new customer how they had heard of the shop, and 61 said Instagram or a forwarded WhatsApp. There were 84 new customers in all. The owner’s guess for the same months of 2025 is about 20', traffic: 'organic' },
      { what: 'Followers', before: '188', after: '4,870', platform: 'Instagram', period: '1 Mar 2026, against 31 Jul 2026', formula: 'Total followers on the day. Most live too far away to be customers, and we say so', traffic: 'organic' },
      { what: 'Phone calls asking “is it ready?”', before: '25 a day', after: '15 a day', platform: 'The shop’s phone', period: 'One week in Mar 2026, against one week in Jul 2026', formula: 'Counted by hand, with a pencil', traffic: 'organic' },
    ],
    leftOut: 'People don’t always remember where they heard of us. Raju thinks it was him.',
    part: { mine: ['Strategy', 'Writing', 'Design', 'Art direction', 'Shooting', 'Editing', 'Community', 'Reporting'], others: 'Half a day a week, for five months, usually sitting on the folding table. A sign painter two shops down painted the list. Everybody at the laundry did the laundry.' },
  },
  {
    slug: 'jaldi', character: 'sneaker', name: 'Jaldi', sample: true,
    trade: 'Fashion. Everyday sneakers, sold online',
    colour: '#5B2A86', ink: '#FFFFFF',
    platforms: 'Instagram, YouTube Shorts', year: '2026', role: 'Strategy, writing, editing, community',
    headline: 'Average watch time on 10-second Reels went from 3.2 to 7.6 seconds',
    hello: "hi, i’m a shoe, no time, come on, i’ll explain on the stairs",
    usedTo: "i used to post ‘crafted for your journey’, what journey, where, nobody said, i stood there for two years",
    asides: {
      before: 'boring bit, run through it',
      people: "they’re late, i love them",
      sheet: 'rules, ok, read them while moving',
      flop: "we fell, it’s fine, everyone falls, keep going",
      result: 'is this the finish line, is it, oh it keeps going, good',
    },
    before: {
      problem: 'Slow shots of shoes turning on a plinth, set to piano. Athletes nobody recognised, looking at hills. The people buying the shoes had never seen a hill before nine in the morning.',
      numbers: ['3.2 seconds average watch time', '48% stayed to watch a YouTube Short', '210 orders a month from social, nearly all paid'],
    },
    people: {
      who: 'People aged 18 to 29 in their first or second job, who run for trains far more often than they run for fun.',
      cared: 'The 8:12. Not calories, not personal bests. We stopped talking about fitness completely and nobody complained.',
    },
    sheet: {
      always: ['Starts already moving', 'Runs for ordinary reasons', 'Slows down when someone needs a real answer'],
      never: ['Mentions weight, bodies or burning anything', 'Shows anyone running for a moving train', 'Uses a full stop, except when it matters'],
      bad: 'Crafted for your journey. Engineered for greatness. Discover the all-new Jaldi One.',
      good: "it’s 8:09, the train’s at 8:12, you live four minutes away, ok, so, shoes",
    },
    posts: [
      { id: 'eight-twelve', format: 'Reel', title: 'The 8:12', alt: 'Huge slanted numbers reading 8:12, with a sneaker sprinting through the gap between the 8 and the 1.', caption: "it’s 8:09, you live four minutes away, go", why: 'Filmed in one take with a real commuter, who runs to the station and stops at the gate. We never film on a platform. It’s cut to end before you’re ready. The last frame is the first frame, so it starts again before you notice.' },
      { id: 'reasons-we-ran', format: 'Post', title: 'Reasons we ran this week', alt: 'Seven lanes of a running track, each with a reason written along it: the bus, the rain, a dog, the last samosa.', caption: 'tuesday was a dog, friendly, still ran', why: 'We asked for reasons in a Story and got 387. The followers wrote this one. We only picked.' },
      { id: 'size-8', format: 'Post', title: 'size 8 is gone', alt: 'An empty shoebox flying apart, with a shoe-shaped hole where the shoe should be.', caption: 'it was here, you blinked', why: 'An out-of-stock notice that people shared. Sizes 7 and 9 sold out the same week.' },
      { id: 'stairs', format: 'YouTube Short', title: 'Stairs against lift', alt: 'A zigzag staircase in flat colour with a sneaker near the top. Beside it, a lift stuck between floors.', caption: 'the lift is still thinking about it', why: 'A race with a clear winner. We put the result in the last half second.' },
    ],
    threads: [
      { note: 'The most liked thing we wrote all year was a reply.', turns: [
        { who: 'them', text: 'why do you never use a full stop' },
        { who: 'brand', text: "it’s at the finish, haven’t seen it yet" },
      ] },
      { note: 'Joke first, but the answer is in the same breath.', turns: [
        { who: 'them', text: 'how do i return these' },
        { who: 'brand', text: "same way, backwards, no ok seriously, i’ve messaged you a pickup link, courier comes tomorrow, keep the box, money’s back in three days" },
        { who: 'them', text: 'that was the fastest return of my life' },
        { who: 'brand', text: "i wanted to be fastest at something else, but ok, thank you" },
      ] },
    ],
    flop: {
      title: 'First hundred to comment win',
      what: 'Free shoes for the first hundred comments. We got 6,300 in fourteen minutes. Around 5,900 came from accounts that do nothing but enter giveaways. They followed us, won or lost, and left.',
      number: '4,100 followers came, 3,700 left',
      lesson: 'Free shoes brought everyone, and then everyone left. I should have asked who I wanted to meet first. I should also have written some rules.',
      next: 'The next prize was a season train pass, with a closing date, written terms and a draw on camera. 212 people entered. We still know most of them.',
    },
    results: [
      { what: 'Average watch time', before: '3.2 sec', after: '7.6 sec', platform: 'Instagram', period: 'Oct to Dec 2025 (31 Reels), against Apr to Jun 2026 (44 Reels). All 9 to 11 seconds', formula: 'Average of each Reel’s “average watch time”. Instagram counts replays in it, and ours loop, so some of this gain is the loop', traffic: 'organic' },
      { what: 'Stayed to watch', before: '48%', after: '71%', platform: 'YouTube Shorts', period: 'The same months', formula: 'How often someone met one of our Shorts in the feed and watched, instead of swiping away', traffic: 'organic' },
      { what: 'Orders a month from social', before: '210', after: '640', platform: 'Instagram and YouTube', period: 'A monthly average over the same months. The advertising budget stayed the same', formula: 'Orders whose last click was a tagged social link. Before: about 190 paid and 20 organic. After: about 390 paid and 250 organic', traffic: 'organic and paid' },
    ],
    leftOut: 'The Jaldi One went on sale in the same months, so some of those orders are simply a better shoe. On the other side, “before” was the festive quarter, which is usually the good one.',
    part: { mine: ['Strategy', 'Writing', 'Editing', 'Community'], others: 'One day a week, for six months. A videographer shot everything. A media buyer ran the ads. Jaldi’s own team tested the shoes over ankle braces.' },
  },
  {
    slug: 'late-checkout', character: 'suitcase', name: 'Late Checkout', sample: true,
    trade: 'Travel. Slow holidays by train',
    colour: '#1F6F8B', ink: '#FFFFFF',
    platforms: 'Instagram', year: '2025 to 2026', role: 'Strategy, writing, shooting, community',
    headline: 'Enquiries from Instagram went from 34 to 131, February to February',
    hello: 'I sell slow holidays by train. You lie down. The country goes past. That is all of it.',
    usedTo: "I used to post ‘Wanderlust’ over a photograph of a mountain. It was not our mountain.",
    asides: {
      before: 'I remember this. I was upright the whole time.',
      people: 'They are tired. I recognised them at once.',
      sheet: 'Three rules. Then we may sit.',
      flop: 'I liked this one. Nobody else was up.',
      result: 'Good. May I lie down.',
    },
    before: {
      problem: 'Drone shots, bought ones, of places the company didn’t go to. Every caption asked if you were ready for your next adventure. The customers weren’t. That was why they had booked a train.',
      numbers: ['22 enquiries in July, when we began', '0.4% of the people reached saved a post', '9 posts in a row with the same mountain'],
    },
    people: {
      who: 'Working parents aged 35 to 60, often travelling with their own parents.',
      cared: 'Not planning. In interviews nobody asked what there was to see. They asked how far the bathroom was, and whether there was a chair outside.',
    },
    sheet: {
      always: ['Shows the real chair, the real window', 'Promises less than you will get', 'Answers questions about knees, bathrooms and berths first'],
      never: ['Uses an exclamation mark', 'Says “must-see”', 'Jokes with anyone whose trip has gone wrong'],
      bad: 'Pack your bags and embark on the adventure of a lifetime! Wanderlust awaits!',
      good: 'There is a bed. There is a window. We have not planned anything between the two.',
    },
    posts: [
      { id: 'window-seat', format: 'Post', title: 'Window seat, 6:10 pm', alt: 'A train window. Through it, flat bands of field, river and hill under a low sun. A glass of water stands on the sill.', caption: 'A river. It had somewhere to be. We did not.', why: 'The picture carries a time, and the place is in the location tag for anyone who wants to go. People began replying with their own windows.' },
      { id: 'honest-itinerary', format: 'Carousel', title: 'An honest itinerary', alt: 'A typed itinerary. Day one: arrive. Day two: still there. Day three: lunch, possibly.', slides: ['The plan of a small house, seen from above. The bed to the bathroom is eleven steps. The front door has four steps and a rail. Outside there are two chairs, facing the hill.'], caption: 'Day two is my favourite. Nothing is planned and it goes well.', why: 'A real itinerary for a real trip. It answered the question people were too polite to ask: will I be made to do things?' },
      { id: 'nothing-happens', format: 'Reel', title: 'Nothing happens in this Reel', alt: 'Telegraph wires rising and falling past a train window, over long bands of green and blue.', caption: 'Forty seconds. No cuts. You may leave at any time.', why: 'We told people it was dull, and they stayed to check. Average watch time was 17 of the 40 seconds.' },
      { id: 'out-of-office', format: 'Story', title: 'Out of office', alt: 'A hotel door sign hanging from a handle. It reads: I am not here either.', caption: 'You may copy this one. Everybody has.', why: 'A ready-made auto-reply. It was shared 310 times, and we have since received it from two of our own suppliers.' },
    ],
    threads: [
      { note: 'He booked in the same thread.', turns: [
        { who: 'them', text: 'but is there anything to DO there' },
        { who: 'brand', text: 'There is a chair. It faces the hill.' },
        { who: 'them', text: 'how many chairs' },
        { who: 'brand', text: 'Two. I will hold them for you.' },
      ] },
      { note: 'Out of character, because she needed a real answer.', turns: [
        { who: 'them', text: 'my father is 78 and has a bad knee. is it too much walking?' },
        { who: 'brand', text: 'Honestly, the Ratnagiri house is easier than the hill cottage. It has four steps, a rail and a ground-floor bathroom. The hill has thirty-one steps. We can send you photos of every step in either one before you decide. Kiran' },
      ] },
    ],
    flop: {
      title: 'The sunrise',
      what: 'We got up at four for it. Two people, one tripod, a flask. It’s the best photograph we took all year, and it looked exactly like every other sunrise anyone has ever posted.',
      number: '73 likes and 3 saves',
      lesson: 'It was beautiful and it could have been anybody’s. Nobody follows a tired suitcase to see it get up early.',
      next: 'The next morning we posted the same view with the curtain shut. “I am told it was nice.” It was shared 2,140 times.',
    },
    results: [
      { what: 'Enquiries in February', before: '34', after: '131', platform: 'Instagram', period: 'Feb 2025, before I started, against Feb 2026', formula: 'Messages and forms that asked about dates or price, counted by the bookings team', traffic: 'organic' },
      { what: 'Trips booked from those enquiries', before: '7', after: '27', platform: 'The company’s booking system', period: 'The same two months', formula: 'Paid bookings where the first contact was Instagram', traffic: 'organic' },
      { what: 'Save rate', before: '0.4%', after: '2.9%', platform: 'Instagram', period: 'Apr to Jun 2025, before I started, against Dec 2025 to Feb 2026', formula: 'Saves ÷ accounts reached, across all posts', traffic: 'organic' },
    ],
    leftOut: 'July to February would have looked better: 22 to 131. But February is always busier, so we compared it with the February before.',
    part: { mine: ['Strategy', 'Writing', 'Shooting', 'Community'], others: 'One day a week, for eight months. I answered in public. Farah and the bookings team took over from the first message. A colourist finished the Reels.' },
  },
  {
    slug: 'dekho-mujhe', character: 'palette', name: 'Dekho Mujhe', sample: true,
    trade: 'Beauty. Pressed make-up, sold shade by shade in refillable cases',
    colour: '#F7A6B8', ink: '#1B1420',
    platforms: 'Instagram', year: '2025 to 2026', role: 'Strategy, writing, art direction, community',
    headline: 'A typical post was saved 690 times. It used to be 41',
    hello: 'Eleven shades and one mirror. The mirror knows how lucky it is.',
    usedTo: "I used to post ‘link in bio’. Me. Directing traffic.",
    asides: {
      before: 'An unflattering angle. I have only the one.',
      people: 'They have excellent taste. We found that out when they looked at me.',
      sheet: 'Read it slowly. It is about me.',
      flop: 'I blame the lighting. And then, for once, myself.',
      result: 'They are called saves. People are keeping me.',
    },
    before: {
      problem: 'Before-and-after pictures, and captions about hiding, fixing and correcting. The comments were full of people apologising for their own faces.',
      numbers: ['41 saves on a typical post', '6.1% of orders returned as the wrong shade', 'One comment in three was about something the writer disliked about themselves'],
    },
    people: {
      who: 'People who already enjoy make-up and know what they’re doing. Mostly 20 to 38, in big cities and small ones.',
      cared: 'Colour, finish, and being spoken to as if they had good taste. So we made the palette vain, and never once asked them to be insecure.',
    },
    sheet: {
      always: ['Is vain about itself and generous to you', 'Shows the colour on many skins, in daylight', 'Gives the exact shade and finish'],
      never: ['Says fix, hide, flawless or correct', 'Makes a joke when we have made a mistake', 'Comments on anyone’s face, even kindly'],
      bad: 'Hide those flaws and get picture-perfect skin! Shop now, link in bio!',
      good: 'You have a face. I have eleven colours. I think we should be seen together.',
    },
    posts: [
      { id: 'portrait-of-me', format: 'Post', title: 'Portrait of me, by me', alt: 'A gilt frame. Inside it, six pressed circles of colour stacked into a tall sculpture with a hard shadow.', caption: 'I sat for it. I also painted it. I also bought it.', why: 'It sells the colour as an object worth owning. Nobody’s face is in it, so nobody compares themselves with one.' },
      { id: 'how-to-look', format: 'Carousel', title: 'How to look at me', alt: 'Three arches of colour, one inside another, showing where each shade sits, with a brush laid across them.', slides: ['Five forearms, from very dark skin to very light, each with the same three shades swiped on it. It reads: On you. On you. On you too.', 'A round gilt mirror. It reads: Now look in the mirror. In the glass: I know.'], caption: 'One look, three shades, and all of your attention.', why: 'A proper tutorial, with order, shade names and finish, then the same three shades on five people in the same light. This is the post people kept.' },
      { id: 'worn-to-the-metal', format: 'Reel', title: 'Worn to the metal', alt: 'One pan of deep pink powder, worn away in the middle until a circle of silver shows.', caption: 'This is what being loved looks like.', why: 'Customers post it when they finish a colour. We gave them a reason to, and then a refill.' },
      { id: 'eleven-hundred', format: 'Story', title: 'Eleven hundred photographs', alt: 'A strip of four photographs from a wedding. In every one the make-up palette is in focus and the couple are not.', caption: 'The bride looked lovely too, apparently.', why: 'For wedding season. The bride who owned the palette asked for a print.' },
    ],
    threads: [
      { note: 'The palette may be vain. It’s never vain at you.', turns: [
        { who: 'them', text: 'i can’t wear this colour, not with my skin' },
        { who: 'brand', text: "Take me to a window before you decide. Anaar, the matte one. Five people are wearing it in the pinned post, all in the same light. Start with whoever is nearest to you." },
        { who: 'them', text: 'ok i tried it. ok.' },
        { who: 'brand', text: 'I know. We looked wonderful.' },
      ] },
      { note: 'One line back, because one line came in.', turns: [
        { who: 'them', text: 'new phone case or you' },
        { who: 'brand', text: 'Does the phone case have a mirror? Then what does it do all day.' },
      ] },
    ],
    flop: {
      title: '“I am never wrong. You are early.”',
      what: 'We’d printed the wrong shade name on one batch. People were annoyed, fairly. We answered in character, because it was a very good line. It was also the wrong day for a very good line.',
      number: '64 angry comments in an hour',
      lesson: 'Vanity is for compliments. It’s never for complaints. When the mistake is yours, the character leaves the room and a person walks in.',
      next: 'We took it down, said sorry in ordinary words, and sent the right shade to all 318 people without asking for the wrong one back. The rule now sits at the top of the voice sheet.',
    },
    results: [
      { what: 'Saves on a typical post', before: '41', after: '690', platform: 'Instagram', period: 'Aug to Oct 2025 (38 posts), against Feb to Apr 2026 (45 posts)', formula: 'The middle value of “saves”, read 30 days after posting', traffic: 'organic' },
      { what: 'Orders returned as the wrong shade', before: '6.1%', after: '3.8%', platform: 'The shop’s order system', period: 'The same months', formula: 'Returns marked “wrong shade” ÷ all orders. The batch with the wrong name went out in May, so it isn’t in here', traffic: 'organic and paid' },
      { what: 'Net new followers in three months', before: '1,120', after: '18,300', platform: 'Instagram', period: 'The same months', formula: 'Follows minus unfollows. Adverts ran in both periods on the same budget, and we can’t say which followers they brought', traffic: 'organic and paid' },
    ],
    leftOut: 'Sales went up as well, but the refill launched in the same quarter, so we can’t say how much of that was us. We think fewer wrong shades came from showing each one on five people. We can’t prove it.',
    part: { mine: ['Strategy', 'Writing', 'Art direction', 'Community'], others: 'One day a week, for seven months. A still-life photographer shot the colour. A make-up artist planned the tutorials. An agency ran the ads.' },
  },
];

/* 6. ONE MONTH ON THE WALL --------------------------------------------
   Chugli Chai, June 2026. Thirty pieces, and five days left empty on purpose. */
export const wall = {
  // slug: whose posts the pictures come from. post: the id of one of them. shape: a small drawing from src/work/wall-shapes.ts.
  brand: 'Chugli Chai', slug: 'chugli-chai', month: 'June 2026', sample: true,
  intro: 'Thirty pieces went up for Chugli Chai in June, when the rain arrives and everyone in Pune suddenly wants chai. Nineteen were planned in May. Eleven were not. The Reels went to YouTube Shorts as well. The most shared piece of the month was one nobody planned: a real Flat 302.',
  pieces: [
    { day: 1, purpose: 'talk', planned: true, format: 'Story', shape: 'sugar', hook: 'Who finished the sugar?', caption: "I know who. I want to see if they’ll say it." },
    { day: 2, purpose: 'funny', planned: true, format: 'Reel', post: 'flat-302', hook: 'Flat 302, part four', caption: 'So the treadmill has a dupatta now. It’s settled in.' },
    { day: 3, purpose: 'useful', planned: true, format: 'Carousel', shape: 'milk', hook: 'When to put the milk in', caption: 'After the water has had its say. Not before. I’ll be checking.' },
    { day: 4, purpose: 'funny', planned: false, format: 'Comment', as: 'Reel', hook: 'A reply that became a post', caption: "Someone wrote ‘my chai is my business’. So now it’s everyone’s." },
    { day: 5, purpose: 'sell', planned: true, format: 'Post', shape: 'packet', hook: 'The big packet', caption: 'For people who say it’s just for them.' },
    { day: 6, purpose: 'talk', planned: true, format: 'Story', post: 'biscuit', hook: 'Rescue, or respect?', caption: 'The biscuit fell in. You have eight seconds.' },
    { day: 8, purpose: 'funny', planned: true, format: 'Post', post: 'half-a-cup', hook: 'Half a cup', caption: 'A lie in three parts.' },
    { day: 9, purpose: 'funny', planned: false, format: 'Reel', shape: 'rain', hook: 'It is raining', caption: 'First rain, and three people just remembered a meeting near our stall.' },
    { day: 9, purpose: 'sell', planned: false, format: 'Story', shape: 'stall', hook: 'The stalls are open late', caption: 'You’re going to stand under our roof anyway. Hold something. Tell me things.' },
    { day: 10, purpose: 'talk', planned: false, format: 'Story', shape: 'window', hook: 'Send me your window', caption: 'I want to see everybody’s rain. For no reason.' },
    { day: 11, purpose: 'talk', planned: false, format: 'Carousel', shape: 'parrot', hook: 'Your windows', caption: 'I’ve looked at all 38. Somebody in Kothrud has a parrot and hasn’t mentioned it.' },
    { day: 12, purpose: 'useful', planned: true, format: 'Reel', shape: 'ginger', hook: 'Ginger: crush it, don’t slice it', caption: 'Slicing is polite. This is not the time.' },
    { day: 14, purpose: 'talk', planned: true, format: 'Story', shape: 'pan', hook: 'Sunday chai: who makes it?', caption: 'Not who should. Who does.' },
    { day: 15, purpose: 'funny', planned: true, format: 'Post', shape: 'mug', hook: 'Monday, from the pantry', caption: 'Four people came in to “just rinse a cup”. Nobody rinsed a cup.' },
    { day: 16, purpose: 'useful', planned: true, format: 'Carousel', post: 'who-said-it', hook: 'Everyone in this packet knows each other', caption: 'Ginger and clove used to be close.' },
    { day: 16, purpose: 'useful', planned: false, format: 'Comment', as: 'Story', hook: 'Is there caffeine in it?', caption: 'Yes. About half as much as coffee. Three of you asked, so now everyone knows.' },
    { day: 18, purpose: 'useful', planned: true, format: 'Post', shape: 'jar', hook: 'How long it keeps', caption: 'Six months, closed. In this weather, close it. Close it now.' },
    { day: 19, purpose: 'funny', planned: true, format: 'Reel', shape: 'drill', hook: 'Flat 302, part five', caption: "So there’s a new neighbour, and he owns a drill. We’re all being very normal about it." },
    { day: 19, purpose: 'talk', planned: false, format: 'Story', shape: 'lid', hook: 'Someone left the lid off', caption: 'So you sent the photos yourselves. I didn’t ask. I’m so glad.' },
    { day: 20, purpose: 'sell', planned: true, format: 'Reel', shape: 'morning', hook: 'Six in the morning at the stall', caption: 'He puts the milk in at the right time. Every time. I watch.' },
    { day: 22, purpose: 'funny', planned: true, format: 'Post', shape: 'web', hook: 'Let’s catch up over chai', caption: 'They’ve been saying it since 2022.' },
    { day: 23, purpose: 'useful', planned: true, format: 'Carousel', hook: 'Four kinds of chai, four kinds of news', caption: 'Cutting for quick news. A full glass if it’s about a cousin.' },
    { day: 24, purpose: 'funny', planned: false, format: 'Comment', as: 'Reel', hook: 'We found Flat 302', caption: 'A real one. With a real treadmill. They’ve given permission. They’re so proud.' },
    { day: 24, purpose: 'talk', planned: false, format: 'Story', hook: 'Ask Flat 302 anything', caption: 'They said one hour. It’s been three.' },
    { day: 25, purpose: 'sell', planned: true, format: 'Post', shape: 'umbrella', hook: 'Free cup with a wet umbrella', caption: 'All three stalls, 4 to 7, one each. I want to hear where you were.' },
    { day: 26, purpose: 'funny', planned: true, format: 'Reel', shape: 'clock', hook: 'The quick call', caption: 'Both directors. Cameras on. I’ve never boiled so quietly.' },
    { day: 27, purpose: 'talk', planned: true, format: 'Story', hook: 'What did the umbrella people say?', caption: "We said we’d ask, so we asked. Two of them were on a date. One of them thinks it was a meeting." },
    { day: 29, purpose: 'funny', planned: true, format: 'Post', shape: 'plant', hook: 'Only the plant knows', caption: 'It’s been in every meeting since March. Ask it.' },
    { day: 30, purpose: 'useful', planned: false, format: 'Post', shape: 'cube', hook: 'You asked: less sugar?', caption: 'Put in half, wait a week, tell no one. Only I’ll notice.' },
    { day: 30, purpose: 'sell', planned: false, format: 'Story', shape: 'shelf', hook: 'The big packet is nearly gone', caption: "It was just for them. All fourteen boxes. I’m saying nothing." },
  ] as WallPiece[],
  gaps: [
    { day: 7, why: 'Sunday. Let people miss us.' },
    { day: 13, why: 'Kept free in case something happened. Nothing happened. Lovely.' },
    { day: 17, why: 'Bad news in the city that morning. The post planned for today moved to the 18th.' },
    { day: 21, why: 'Sunday, and no reason to talk.' },
    { day: 28, why: 'No post. We spent the day answering 168 comments instead.' },
  ],
};

/* 7. ABOUT ------------------------------------------------------------ */
export const about = {
  sample: true,
  /** What the characters say about their manager. "They" is used for Kiran. Change it if you need to. */
  gossip: {
    kettle: 'So Kiran reads every comment out loud before replying. In the voices. On the train. Guess how many seats that gets you.',
    bank: "Kiran once explained a joke to Compliance for forty minutes. It was approved as ‘not unfunny’. I have filed it under Wins.",
    sneaker: "kiran has a running app, last run 2023, i check every morning, i’m not angry",
    suitcase: 'Kiran packs three chargers and no socks. I carry both facts.',
    palette: 'Kiran has four thousand photographs of me and one of Kiran, blurred. That is the correct ratio.',
    peg: "Kiran’s cream shirt was white. It was chai. We said so at the time.",
  } as Record<VoiceId, string>,
  /** Shown in the empty frame until /public/portrait.jpg exists. */
  noPortrait: 'Kiran was asked for a photo. Kiran asked if a kettle would do.',
  bio: [
    "I’m Kiran. I look after what brands say online and, more importantly, what they say back.",
    'I started by answering comments for a bakery, where I learnt that someone who is furious about a cake is usually furious about something that happened before the cake. I still work that way. Before I write a word for a brand I read a few hundred of its comments, and I ring the person who answers its phone, because they always know.',
    "Then I work out how it would talk if it were sitting next to you, plan a month of that, make it, and stay around after it goes out. I also spend a surprising amount of time deciding not to post.",
  ],
  career: [
    { when: '2025 to now', what: 'Independent social media manager', where: 'Six brands, one kettle' },
    { when: '2022 to 2025', what: 'Senior social media executive', where: 'Tuesday & Co, an agency in Mumbai' },
    { when: '2020 to 2022', what: 'Social media executive', where: 'Tuesday & Co' },
    { when: '2018 to 2020', what: 'Community assistant', where: 'Three Ovens Bakery. Mostly apologising for cakes' },
  ],
  services: [
    { name: 'Finding the voice', what: 'A two-week job. You get a voice sheet your whole team can use without me.' },
    { name: 'A month of content', what: 'Planned, written and made, with gaps left for whatever happens.' },
    { name: 'Talking to people', what: 'Comments and messages, answered every day by a person.' },
    { name: 'Launches', what: 'Before, during and the quiet week after, which is when it counts.' },
    { name: 'Bad days', what: 'A plan for complaints and terrible news, written while everyone is calm.' },
    { name: 'Honest reports', what: 'One page a month. What worked, what didn’t, what we’ll change.' },
  ],
  tools: ['Figma', 'CapCut', 'Premiere Pro', 'Meta Business Suite', 'YouTube Studio', 'LinkedIn Page analytics', 'Notion', 'Google Sheets', 'Locobuzz', 'a paper notebook'],
  languages: ['English', 'हिन्दी', 'मराठी', 'enough Gujarati to follow an argument'],
};

/* 8. CONTACT ---------------------------------------------------------- */
export const contact = {
  before: 'This one has nothing to say yet. Tell it who it is.',
  kinds: [
    // "mail" is how the email introduces them.
    { id: 'product', label: 'Something you buy', mail: 'We sell a product.' },
    { id: 'cafe', label: 'A café', mail: 'We run a café.' },
    { id: 'app', label: 'An app', mail: 'We make an app.' },
    { id: 'label', label: 'A clothing label', mail: 'We run a clothing label.' },
    { id: 'person', label: 'A person', mail: 'It’s just me. I’m a person.' },
    { id: 'other', label: 'Something else', mail: 'We weren’t on your list, but here we are.' },
  ],
  tones: [
    { id: 'warm', label: 'Warm' },
    { id: 'cheeky', label: 'Cheeky' },
    { id: 'calm', label: 'Calm' },
    { id: 'blunt', label: 'Blunt' },
  ],
  /** kind then tone. The first thing the new voice ever says. */
  firstWords: {
    product: {
      warm: "I’ll be in the cupboard. Whenever you’re ready.",
      cheeky: "Read the back of the packet. That’s where I tell the truth.",
      calm: 'You finish me. You buy another. No drama.',
      blunt: "It’s shampoo. It won’t change your life. Your hair will be clean.",
    },
    cafe: {
      warm: "You look like you’ve had a morning. Sit. The good table’s free.",
      cheeky: "We’ve seen you walk past twice. The samosas have seen you too.",
      calm: 'The coffee is hot. The chair is yours.',
      blunt: "The croissant is from yesterday. It’s half price. It’s still good.",
    },
    app: {
      warm: "Take your time. I’ll remember where you stopped.",
      cheeky: "I’d send you a notification, but we both know what you do with those.",
      calm: 'Nothing needs you right now. You can put me down.',
      blunt: 'Two features. You’ll use one.',
    },
    label: {
      warm: "Wear it until it’s yours. It takes about a week.",
      cheeky: "It goes with everything you own. We’ve seen what you own.",
      calm: 'One good shirt. Then another, next year.',
      blunt: "It’s linen. It will crease. That’s the deal.",
    },
    person: {
      warm: "I answer my own messages. Slowly, but it’s really me.",
      cheeky: "I wrote my bio in the third person. I live alone.",
      calm: "I’d rather say one useful thing a week.",
      blunt: 'I know three things very well. Ask me about those.',
    },
    other: {
      warm: "I don’t know what I am yet. But I’m very glad you came.",
      cheeky: "They put me under ‘something else’. Good. Nobody’s watching us here.",
      calm: 'You can decide what I am later. I’ll wait here.',
      blunt: "I’m not on your list. That’s a problem with the list.",
    },
  } as Record<string, Record<string, string>>,
  after: 'Want it to keep talking?',
  /** What happens once somebody writes. Only promise what you will really do. */
  start: [
    'You write. I answer within one working day, usually with a question.',
    'We talk for half an hour, free. I’ll have read your comments first.',
    'If we get on, we start with the voice: two weeks, one fixed price, agreed before we begin. You decide about the rest after that.',
  ],
};

/* 9. TESTIMONIALS -----------------------------------------------------
   Leave this empty until a real person has written one AND agreed to be named.
   Only entries with permission: true are shown. */
export const testimonials: Testimonial[] = [];
