import type { Topic } from '@/types/content'

const topic: Topic = {
  id: '01c-panorama-exercises',
  title: 'Five worked exercises',
  type: 'case-study',
  estimatedMinutes: 25,
  sections: [
    {
      id: 'how-this-works',
      title: 'How these differ from the quiz',
      body: `The checkpoint quiz asks you to **recognise** the right answer among four. These ask you to **produce** it.\n\nEach exercise is a short desk situation: a scenario, the numbers you were given, and three to five steps. You type a figure and find out whether the market agrees. A step only opens once the one before it is settled, so a wrong number early does not quietly poison everything after it. And each step keeps its working, which appears once you have either answered or asked to see it.\n\nThey are deliberately small. None should take more than five minutes, and none needs anything beyond arithmetic you can do in your head or on a phone. What they do need is that you decide **which** arithmetic, which is the part a multiple-choice question hands you for free.\n\nTwo habits are worth bringing with you. The first is to **write the units down**: half the errors on a real desk are a tonne/lot slip or a \u00a2/lb against $/t slip, and these exercises are built so that a unit mistake gives you a plausible-looking wrong number rather than an obviously absurd one. The second is to **guess the order of magnitude first**. If you expect a few thousand dollars and the formula gives you $360, one of the two is wrong, and it is worth knowing which before you move on.\n\nUse the hint before the solution. The hint names the move; the solution does it for you.`,
    },
    {
      id: 'ex-sizing',
      title: 'Exercise 1: size the hedge',
      body: `Futures trade in whole lots and cargoes do not arrive in multiples of them. This one is about the tonnage left over, which is small, easy to ignore, and a position nobody decided to take.`,
      visual: 'ex-sizing-hedge',
    },
    {
      id: 'ex-margin',
      title: 'Exercise 2: walk the margin',
      body: `A correct hedge, held for three days, through a market that moves against you and then back. Follow the cash rather than the value, because they are not the same thing and only one of them can bankrupt a desk.`,
      visual: 'ex-margin-walk',
    },
    {
      id: 'ex-carry',
      title: 'Exercise 3: price the carry',
      body: `A future quoted above spot, a warehouse slot, and a bank line. Work out whether the gap is an opportunity or just the bill for waiting, then watch what one change in financing does to the answer.`,
      visual: 'ex-carry-arb',
    },
    {
      id: 'ex-balance',
      title: 'Exercise 4: make the balance sheet move',
      body: `Four numbers, one identity, and a drought. The point is not the subtraction: it is seeing how a small change in production becomes a large change in the only line free to absorb it.`,
      visual: 'ex-balance-sheet',
    },
    {
      id: 'ex-book',
      title: 'Exercise 5: walk the order book',
      body: `You need a hedge on before the close and the bid is not deep enough to take it in one go. Compute what the screen price actually costs you, then decide what you would do differently.`,
      visual: 'ex-order-book',
    },
    {
      id: 'debrief',
      title: 'Debrief: what the five have in common',
      body: `Read back over the five takeaways and a single theme runs through them.\n\nEvery one of them is a gap between the clean number and the executed number.\n\n- The hedge ratio said 73.7 lots; the exchange sold you 74.\n- The hedge was perfect on value and cost $11,000 in cash along the way.\n- The contango was an arbitrage at one financing rate and nothing at another.\n- The balance sheet balanced exactly, and the whole shock went into one line.\n- The screen said $4,500 and you sold at $4,493.16.\n\nNone of these is an error. Each is the difference between the market as it is written down and the market as it settles, and closing that gap is most of what the operational side of this job consists of. A quiz can test whether you know that variation margin exists. Only a number you had to produce yourself tells you what it feels like when it leaves the account.\n\n**Next:** the live futures screen. You have now priced a carry, walked a book and funded a hedge on paper, at your own pace, with the working one click away. On the screen the tape does not wait, and that is the only thing that changes.`,
    },
  ],
}

export default topic
