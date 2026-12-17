import React from 'react';
import ReferenceCirclesStage from './ReferenceCirclesStage';
import TwoReferencesStage from './TwoReferencesStage';
import CastingNinesStage from './CastingNinesStage';
import Multiply11Stage from './Multiply11Stage';
import DecimalShiftStage from './DecimalShiftStage';
import RoundAdjustStage from './RoundAdjustStage';
import PowerOf10Stage from './PowerOf10Stage';
import DivisionStage from './DivisionStage';
import FractionButterflyStage from './FractionButterflyStage';
import CrissCrossStage from './CrissCrossStage';
import BonusTrickStage from './BonusTrickStage';

export default function AnimatedStage({ visualEngine, visual, stepIndex }) {
  if (!visual) return null;

  switch (visualEngine) {
    case 'reference-circles':
      return <ReferenceCirclesStage visual={visual} stepIndex={stepIndex} />;
    case 'two-references':
      return <TwoReferencesStage visual={visual} stepIndex={stepIndex} />;
    case 'casting-nines':
      return <CastingNinesStage visual={visual} stepIndex={stepIndex} />;
    case 'multiply-11':
      return <Multiply11Stage visual={visual} stepIndex={stepIndex} />;
    case 'decimal-shift':
      return <DecimalShiftStage visual={visual} stepIndex={stepIndex} />;
    case 'round-adjust':
      return <RoundAdjustStage visual={visual} stepIndex={stepIndex} />;
    case 'power-of-10':
      return <PowerOf10Stage visual={visual} stepIndex={stepIndex} />;
    case 'division-stage':
      return <DivisionStage visual={visual} stepIndex={stepIndex} />;
    case 'fraction-butterfly':
      return <FractionButterflyStage visual={visual} stepIndex={stepIndex} />;
    case 'criss-cross':
      return <CrissCrossStage visual={visual} stepIndex={stepIndex} />;
    case 'bonus-trick':
    default:
      return <BonusTrickStage visual={visual} stepIndex={stepIndex} />;
  }
}
