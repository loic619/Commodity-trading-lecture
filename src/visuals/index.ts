import type { ComponentType } from 'react'
import type { VisualTextDef } from '@/lib/visualText'
import ThreeLaws, { textDef as threeLawsText } from './ThreeLaws'
import DeadEnds, { textDef as deadEndsText } from './DeadEnds'
import RiddleScene, { textDef as riddleSceneText } from './RiddleScene'
import VehicleScene from './VehicleScene'
import FlowTraps from './FlowTraps'
import GeometricMultiplier from './GeometricMultiplier'
import TermStructureChart from './TermStructureChart'
import ContangoChart from './ContangoChart'
import BackwardationChart from './BackwardationChart'
import CashCarrySimulator from './CashCarrySimulator'
import MarketInfluences, { textDef as marketInfluencesText } from './MarketInfluences'
import ArbitrageExercise from './ArbitrageExercise'
import UnitConversions from './UnitConversions'
import PriceFactorsGrid, { textDef as priceFactorsGridText } from './PriceFactorsGrid'
import TankerTypes, { textDef as tankerTypesText } from './TankerTypes'
import WorldscaleExample, { textDef as worldscaleExampleText } from './WorldscaleExample'
import SqueezeSimulator from './SqueezeSimulator'
import MandateReveal, { textDef as mandateRevealText } from './MandateReveal'
import CommodityDonutChart from './CommodityDonutChart'
import TraderTypes from './TraderTypes'
import BrentTriangle, { textDef as brentTriangleText } from './BrentTriangle'
import BrentBasket, { textDef as brentBasketText } from './BrentBasket'
import PriceBuildup, { textDef as priceBuildupText } from './PriceBuildup'
import ExposureLadder, { textDef as exposureLadderText } from './ExposureLadder'
import FortiesSystem, { textDef as fortiesSystemText } from './FortiesSystem'
import SwapSimulator from './SwapSimulator'
import CfdCurve, { textDef as cfdCurveText } from './CfdCurve'
import CharterTypes, { textDef as charterTypesText } from './CharterTypes'
import DemurrageWhoPays, { textDef as demurrageWhoPaysText } from './DemurrageWhoPays'
import WorldscaleCalculator from './WorldscaleCalculator'
import LaytimeDemurrage from './LaytimeDemurrage'
import DistillationColumn, { textDef as distillationColumnText } from './DistillationColumn'
import CrudeQualityScatter from './CrudeQualityScatter'
import GpwCalculator from './GpwCalculator'
import RefineryTypes, { textDef as refineryTypesText } from './RefineryTypes'
import SupplyDemandRegion, { textDef as supplyDemandRegionText } from './SupplyDemandRegion'
import TechnicalSchematics, { textDef as technicalSchematicsText } from './TechnicalSchematics'
import PriceVolumeOI, { textDef as priceVolumeOIText } from './PriceVolumeOI'
import CoffeeOdyssey, { textDef as coffeeOdysseyText } from './CoffeeOdyssey'
import ArabicaRobusta, { textDef as arabicaRobustaText } from './ArabicaRobusta'
import ExchangeFunctions, { textDef as exchangeFunctionsText } from './ExchangeFunctions'
import RobustaContract, { textDef as robustaContractText } from './RobustaContract'
import VietnamCaseStudy, { textDef as vietnamCaseStudyText } from './VietnamCaseStudy'
import PtbfMechanics, { FuturesOnlySim } from './PtbfMechanics'
import OptionPayoff from './OptionPayoff'
import OptionGreeks from './OptionGreeks'
import BasisPnl from './BasisPnl'
import SdScenario from './SdScenario'
import SdBalanceSheet from './SdBalanceSheet'
import GuidedTradeSim from './GuidedTradeSim'
import TraderInbox from './TraderInbox'
import AnalystInbox from './AnalystInbox'
import GasolineSwap, { textDef as gasolineSwapText } from './GasolineSwap'
import EfpDiagram, { textDef as efpDiagramText } from './EfpDiagram'
import MarginSimulator from './MarginSimulator'
import SwapTimeline from './SwapTimeline'
import NetworkExplosion, { textDef as networkExplosionText } from './NetworkExplosion'
import VolumeOiFlow, { textDef as volumeOiFlowText } from './VolumeOiFlow'
import RollingOiWave, { textDef as rollingOiWaveText } from './RollingOiWave'
import UnhedgeableMarkets, { textDef as unhedgeableMarketsText } from './UnhedgeableMarkets'
import CbotTimeline, { textDef as cbotTimelineText } from './CbotTimeline'
import CropCalendar, { textDef as cropCalendarText } from './CropCalendar'
import WarrantLifecycle, { textDef as warrantLifecycleText } from './WarrantLifecycle'
import RollYield from './RollYield'
import StuScatter from './StuScatter'
import OrderBook from './OrderBook'
import ParcelJourney from './ParcelJourney'
import MarketBenefits from './MarketBenefits'
import FuturesContractDoc, { textDef as futuresContractDocText } from './FuturesContractDoc'
import DeskOrganisation from './DeskOrganisation'
import TradeWorkflow, { textDef as tradeWorkflowText } from './TradeWorkflow'
import PhysicalFlow, { textDef as physicalFlowText } from './PhysicalFlow'
import TraderPillars, { textDef as traderPillarsText } from './TraderPillars'
import EveryoneIsATrader from './EveryoneIsATrader'
import PtbfInvention from './PtbfInvention'
import SdUniversal from './SdUniversal'
import SupplyTons from './SupplyTons'
import DemandTons from './DemandTons'
import ExposureBook from './ExposureBook'
import RiskTypes from './RiskTypes'
import HedgeRatioDial from './HedgeRatioDial'
import MvhrCalculator from './MvhrCalculator'
import IncotermsLadder from './IncotermsLadder'
import IncotermsMatrix from './IncotermsMatrix'
import { ExSizingHedge, ExMarginWalk, ExCarryArb, ExBalanceSheet, ExOrderBook } from './exercisesPanorama'
import TenderableParity from './TenderableParity'
import DifferentialAnatomy from './DifferentialAnatomy'
import ArbitrageMap from './ArbitrageMap'
import BasisCompass from './BasisCompass'
import OptionStructures from './OptionStructures'
import Black76Pricer from './Black76Pricer'
import PriceFeedbackLoop from './PriceFeedbackLoop'
import CallOnOpec from './CallOnOpec'
import StocksAndSpare from './StocksAndSpare'
import ValueChain from './ValueChain'
import ConversionUnits from './ConversionUnits'
import CapacityUtilisation from './CapacityUtilisation'
import CrudeYields from './CrudeYields'
import CrudeBenchmarks from './CrudeBenchmarks'
import ProductUnits from './ProductUnits'
import InformationCalendar from './InformationCalendar'
import OilEventHistory from './OilEventHistory'
import DowPhases from './DowPhases'
import FibonacciRibbon from './FibonacciRibbon'
import LongShortSenses from './LongShortSenses'
import FixedVsFloating from './FixedVsFloating'
import HedgeLifecycle from './HedgeLifecycle'
import OilContracts from './OilContracts'
import FormulaGap from './FormulaGap'
import BrentWhy from './BrentWhy'
import { DatedWindow, BfoeForward, DflSpread } from './BrentComplexMechanics'
import PraIndex from './PraIndex'
import TimeValueCargo from './TimeValueCargo'
import CfdSettlement from './CfdSettlement'
import PriceToRefiner from './PriceToRefiner'
import FreightCostStack from './FreightCostStack'
import SmallTankerScale from './SmallTankerScale'
import WorldscaleMistakes from './WorldscaleMistakes'
import FreightMarketResearch from './FreightMarketResearch'
import QuoteAnatomy from './QuoteAnatomy'
import RecapAnalysis from './RecapAnalysis'
import CharteringTiming from './CharteringTiming'
import OfferCounterLadder from './OfferCounterLadder'
import SubjectsLifting from './SubjectsLifting'
import VettingFunnel from './VettingFunnel'
import BackToBackGap from './BackToBackGap'
import { LaycanWatch, PortClearance } from './PreFixtureOps'
import DelayFamilies from './DelayFamilies'
import { PortPhysicalLayer, PortAdminLayer } from './LoadPortLayers'
import { LoadingDocuments, PortLog } from './LoadingRecords'
import { BerthingConfigurations, LoadSequence } from './BerthOperations'
import { ShipShoreFigures, BillOfLading } from './CargoMeasurement'
import TankerDimensions, { textDef as tankerDimensionsText } from './TankerDimensions'
import DraftCapacityCalc from './DraftCapacityCalc'
import VoyageEstimator from './VoyageEstimator'
import TankerCargoSystem from './TankerCargoSystem'
import TankerEquipment from './TankerEquipment'
import CapacityDraftNotions from './CapacityDraftNotions'
import VoyageParties from './VoyageParties'
import FixtureRecapAnatomy from './FixtureRecapAnatomy'
import BrokerNetwork from './BrokerNetwork'
import LaycanTimeline from './LaycanTimeline'
import PumpingPressure from './PumpingPressure'
import DisputeLadder from './DisputeLadder'
import TcTimeline from './TcTimeline'

export const visualRegistry: Record<string, ComponentType> = {
  'three-laws': ThreeLaws,
  'dead-ends': DeadEnds,
  'riddle-scene': RiddleScene,
  'vehicle-scene': VehicleScene,
  'flow-traps': FlowTraps,
  'geometric-multiplier': GeometricMultiplier,
  'term-structure-chart': TermStructureChart,
  'contango-chart': ContangoChart,
  'backwardation-chart': BackwardationChart,
  'cash-carry-simulator': CashCarrySimulator,
  'market-influences': MarketInfluences,
  'arbitrage-exercise': ArbitrageExercise,
  'unit-conversions': UnitConversions,
  'price-factors-grid': PriceFactorsGrid,
  'tanker-types': TankerTypes,
  'tanker-dimensions': TankerDimensions,
  'draft-capacity-calc': DraftCapacityCalc,
  'voyage-estimator': VoyageEstimator,
  'tanker-cargo-system': TankerCargoSystem,
  'tanker-equipment': TankerEquipment,
  'capacity-draft-notions': CapacityDraftNotions,
  'voyage-parties': VoyageParties,
  'fixture-recap-anatomy': FixtureRecapAnatomy,
  'broker-network': BrokerNetwork,
  'laycan-timeline': LaycanTimeline,
  'pumping-pressure': PumpingPressure,
  'dispute-ladder': DisputeLadder,
  'tc-timeline': TcTimeline,
  'worldscale-example': WorldscaleExample,
  'squeeze-simulator': SqueezeSimulator,
  'mandate-reveal': MandateReveal,
  'commodity-donut-chart': CommodityDonutChart,
  'trader-types': TraderTypes,
  'brent-triangle': BrentTriangle,
  'brent-basket': BrentBasket,
  'price-buildup': PriceBuildup,
  'exposure-ladder': ExposureLadder,
  'forties-system': FortiesSystem,
  'swap-simulator': SwapSimulator,
  'cfd-curve': CfdCurve,
  'charter-types': CharterTypes,
  'demurrage-whopays': DemurrageWhoPays,
  'worldscale-calculator': WorldscaleCalculator,
  'laytime-demurrage': LaytimeDemurrage,
  'distillation-column': DistillationColumn,
  'crude-quality-scatter': CrudeQualityScatter,
  'gpw-calculator': GpwCalculator,
  'refinery-types': RefineryTypes,
  'supply-demand-region': SupplyDemandRegion,
  'technical-schematics': TechnicalSchematics,
  'price-volume-oi': PriceVolumeOI,
  'coffee-odyssey': CoffeeOdyssey,
  'arabica-robusta': ArabicaRobusta,
  'exchange-functions': ExchangeFunctions,
  'robusta-contract': RobustaContract,
  'vietnam-case-study': VietnamCaseStudy,
  'ptbf-mechanics': PtbfMechanics,
  'futures-ticker': FuturesOnlySim,
  'option-payoff': OptionPayoff,
  'option-greeks': OptionGreeks,
  'basis-pnl': BasisPnl,
  'sd-scenario': SdScenario,
  'sd-balance-sheet': SdBalanceSheet,
  'guided-trade-sim': GuidedTradeSim,
  'trader-inbox': TraderInbox,
  'analyst-inbox': AnalystInbox,
  'gasoline-swap': GasolineSwap,
  'efp-diagram': EfpDiagram,
  'margin-simulator': MarginSimulator,
  'swap-timeline': SwapTimeline,
  'network-explosion': NetworkExplosion,
  'volume-oi-flow': VolumeOiFlow,
  'rolling-oi': RollingOiWave,
  'unhedgeable-markets': UnhedgeableMarkets,
  'cbot-timeline': CbotTimeline,
  'crop-calendar': CropCalendar,
  'warrant-lifecycle': WarrantLifecycle,
  'roll-yield': RollYield,
  'stu-scatter': StuScatter,
  'order-book': OrderBook,
  'parcel-journey': ParcelJourney,
  'market-benefits': MarketBenefits,
  'futures-contract-doc': FuturesContractDoc,
  'desk-organisation': DeskOrganisation,
  'trade-workflow': TradeWorkflow,
  'physical-flow': PhysicalFlow,
  'trader-pillars': TraderPillars,
  'everyone-is-a-trader': EveryoneIsATrader,
  'ptbf-invention': PtbfInvention,
  'sd-universal': SdUniversal,
  'supply-tons': SupplyTons,
  'demand-tons': DemandTons,
  'exposure-book': ExposureBook,
  'risk-types': RiskTypes,
  'hedge-ratio-dial': HedgeRatioDial,
  'mvhr-calculator': MvhrCalculator,
  'incoterms-ladder': IncotermsLadder,
  'incoterms-matrix': IncotermsMatrix,
  // Guided exercises — longer than a quiz question, shorter than a case study
  'ex-sizing-hedge': ExSizingHedge,
  'ex-margin-walk': ExMarginWalk,
  'ex-carry-arb': ExCarryArb,
  'ex-balance-sheet': ExBalanceSheet,
  'ex-order-book': ExOrderBook,
  'tenderable-parity': TenderableParity,
  'differential-anatomy': DifferentialAnatomy,
  'arbitrage-map': ArbitrageMap,
  'basis-compass': BasisCompass,
  'option-structures': OptionStructures,
  'black76-pricer': Black76Pricer,
  'price-feedback-loop': PriceFeedbackLoop,
  'call-on-opec': CallOnOpec,
  'stocks-and-spare': StocksAndSpare,
  'value-chain': ValueChain,
  'conversion-units': ConversionUnits,
  'capacity-utilisation': CapacityUtilisation,
  'crude-yields': CrudeYields,
  'crude-benchmarks': CrudeBenchmarks,
  'product-units': ProductUnits,
  'information-calendar': InformationCalendar,
  'oil-event-history': OilEventHistory,
  'dow-phases': DowPhases,
  'fibonacci-ribbon': FibonacciRibbon,
  'long-short-senses': LongShortSenses,
  'fixed-vs-floating': FixedVsFloating,
  'hedge-lifecycle': HedgeLifecycle,
  'oil-contracts': OilContracts,
  'formula-gap': FormulaGap,
  'brent-why': BrentWhy,
  'dated-window': DatedWindow,
  'bfoe-forward': BfoeForward,
  'dfl-spread': DflSpread,
  'pra-index': PraIndex,
  'time-value-cargo': TimeValueCargo,
  'cfd-settlement': CfdSettlement,
  'price-to-refiner': PriceToRefiner,
  'freight-cost-stack': FreightCostStack,
  'small-tanker-scale': SmallTankerScale,
  'worldscale-mistakes': WorldscaleMistakes,
  'freight-market-research': FreightMarketResearch,
  'quote-anatomy': QuoteAnatomy,
  'recap-analysis': RecapAnalysis,
  'chartering-timing': CharteringTiming,
  'offer-counter-ladder': OfferCounterLadder,
  'subjects-lifting': SubjectsLifting,
  'vetting-funnel': VettingFunnel,
  'back-to-back-gap': BackToBackGap,
  'laycan-watch': LaycanWatch,
  'port-clearance': PortClearance,
  'delay-families': DelayFamilies,
  'port-physical-layer': PortPhysicalLayer,
  'port-admin-layer': PortAdminLayer,
  'loading-documents': LoadingDocuments,
  'port-log': PortLog,
  'berthing-configurations': BerthingConfigurations,
  'load-sequence': LoadSequence,
  'ship-shore-figures': ShipShoreFigures,
  'bill-of-lading': BillOfLading,
}

// Visuals whose text is editable expose a VisualTextDef schema here.
export const visualTextRegistry: Record<string, VisualTextDef> = {
  'three-laws': threeLawsText,
  'dead-ends': deadEndsText,
  'riddle-scene': riddleSceneText,
  'mandate-reveal': mandateRevealText,
  'market-influences': marketInfluencesText,
  'price-factors-grid': priceFactorsGridText,
  'tanker-types': tankerTypesText,
  'tanker-dimensions': tankerDimensionsText,
  'worldscale-example': worldscaleExampleText,
  'brent-triangle': brentTriangleText,
  'brent-basket': brentBasketText,
  'price-buildup': priceBuildupText,
  'exposure-ladder': exposureLadderText,
  'forties-system': fortiesSystemText,
  'cfd-curve': cfdCurveText,
  'charter-types': charterTypesText,
  'demurrage-whopays': demurrageWhoPaysText,
  'distillation-column': distillationColumnText,
  'refinery-types': refineryTypesText,
  'supply-demand-region': supplyDemandRegionText,
  'technical-schematics': technicalSchematicsText,
  'price-volume-oi': priceVolumeOIText,
  'coffee-odyssey': coffeeOdysseyText,
  'arabica-robusta': arabicaRobustaText,
  'exchange-functions': exchangeFunctionsText,
  'robusta-contract': robustaContractText,
  'vietnam-case-study': vietnamCaseStudyText,
  'gasoline-swap': gasolineSwapText,
  'efp-diagram': efpDiagramText,
  'network-explosion': networkExplosionText,
  'trade-workflow': tradeWorkflowText,
  'physical-flow': physicalFlowText,
  'trader-pillars': traderPillarsText,
  'volume-oi-flow': volumeOiFlowText,
  'rolling-oi': rollingOiWaveText,
  'unhedgeable-markets': unhedgeableMarketsText,
  'cbot-timeline': cbotTimelineText,
  'crop-calendar': cropCalendarText,
  'warrant-lifecycle': warrantLifecycleText,
  'futures-contract-doc': futuresContractDocText,
}
