import type { Topic } from '@/types/content'

const topic: Topic = {
  id: '01-laden-passage',
  title: 'Laden passage operations I: tracking the voyage',
  type: 'lecture',
  estimatedMinutes: 35,
  sections: [
    {
      id: 'position-etas',
      title: 'Vessel position, ETAs & onward orders',
      body: `The ship has sailed, and the operator's product is now **information**.\n\nThe CP obliges the Master to report noon positions and updated ETAs on a set schedule, and immediately when the ETA moves beyond a tolerance. Receivers plan berths off that number, traders time sales and hedges off it, agents book pilots off it.\n\nThen there are the **onward orders**. A crude cargo fixed \u201cUKC-Med, orders\u201d must be declared by the charterer within the CP's notice structure: the discharge range narrowed 72 hours before Gibraltar, say, and the final port 48 hours. Late orders mean detention for the charterer, while premature commitment kills the trading optionality the orders clause was bought for in the first place.\n\nThat tension is the whole point. The trader wants the destination open while the cargo is being re-sold afloat, so every day of silence is option value and every day closer to the deadline is operational risk. An oil cargo afloat with orders still open is a live trading position, and the operator's ETA discipline is what lets the trader sell it two more times before Gibraltar.`,
    },
    {
      id: 'heating-tracking',
      title: 'Heating & vessel tracking',
      body: `**Heating.** Fuel oil, heavy crudes and bitumen carry **heating instructions** in the CP: maintain (say) 50 °C, raise to 55 °C for discharge. The ship logs tank temperatures daily; the operator watches them, because failure is asymmetric and slow, a cargo allowed to cool sets like boot polish, and re-heating burns days and bunkers *if it works at all*. Under-heating claims (unpumpable cargo, extended discharge time, ROB left on board) are among the ugliest in the book. Extra heating beyond CP instructions is billable: log it or lose it.\n\n**Tracking.** AIS made every laden tanker a public data point: operators, traders and analysts watch positions, speeds and destination fields in real time (Kpler, Vortexa: the same tools the commodity course listed as S&D sources). Operationally: verify the ship is ON the agreed route at the agreed speed (a slow ship burns your laycan at the discharge berth); commercially: remember the market watches YOUR ship too, a laden VLCC altering course for Singapore IS information, and dark activity (AIS off) is a sanctions red flag that vetting desks screen for.`,
    },
    {
      id: 'distance-time-routing',
      title: 'Distance & time: weather routing',
      body: `The passage estimate from the fixture module becomes a live document. Distance divided by speed gives days, but the honest version adds current and seasonal weather margins, canal and strait queue times, and bunker-stop detours; standard practice pads a sea passage by about 5% for weather.\n\n**Weather routing** services take the ship's characteristics and the forecast and recommend the least-time or least-fuel track, which is not the shortest line: a longer route around a storm system beats a shorter one through it on days, on fuel and on cargo safety alike. The route file matters legally too, because a ship that followed a recommended weather route has a strong answer to the question of why she arrived late. And where the CP gives the charterer **speed options**, economical or full, the laden passage is the lever: slow-steam into a congested discharge port to save bunkers and arrive when the berth does, or push to catch a market window. Every knot is the cube law from the estimator.\n\nThe operator reruns the voyage estimate at every ETA revision: days, bunkers, and arrival vs the discharge programme, drift is managed early or paid for later.`,
    },
    {
      id: 'deviation',
      title: 'Deviation',
      body: `**Deviation**, departing from the contractual (customary/agreed) route, is one of maritime law's oldest and sharpest doctrines. Two categories are settled:\n\n- **Permitted**: saving life at sea, always, and typically saving property, plus any liberty the CP grants expressly (\u201cany ports in any order\u201d, bunkering deviations). Reasonable route choice for weather is not deviation at all.\n- **Unjustified**: everything else, a purely commercial detour the charterer never authorised included.\n\nThe consequence of the second is severe, and classical. The owner can lose the protection of the CP's exceptions and limitations from the moment of deviation, and can prejudice the cargo insurance along with it. Those cases are why owners' P&I clubs treat route discipline as gospel.\n\nThe grey zone is modern, and it is security rerouting. When Red Sea attacks pushed ships around the Cape, was the long way a justified deviation, a CP liberty, or a breach? The answer sits in the war-risks and routing clauses, CONWARTIME and VOYWAR in the dry world and their tanker equivalents here, which is exactly why that boilerplate suddenly carried a price in 2024.\n\nOperator's rule: ANY route change beyond ordinary navigation gets flagged to charterers in writing, with reason: the paper trail converts a potential deviation dispute into an agreed adjustment.`,
    },
  ],
}

export default topic
