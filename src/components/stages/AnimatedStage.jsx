import React, { useState } from 'react';
import { motion } from 'framer-motion';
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

export default function AnimatedStage({ visualEngine, visual, stepIndex, enable3D = true }) {
  const [tilt, setTilt] = useState({ rx: 5, ry: 0 });

  if (!visual) return null;

  const renderInner = () => {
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
  };

  if (!enable3D) {
    return renderInner();
  }

  return (
    <div
      className="perspective-1200 w-full"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({ rx: 6 - py * 12, ry: px * 14 });
      }}
      onMouseLeave={() => setTilt({ rx: 5, ry: 0 })}
    >
      <motion.div
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: 'spring', stiffness: 180, damping: 18 }}
        className="preserve-3d rounded-3xl transition-shadow"
      >
        {renderInner()}
      </motion.div>
    </div>
  );
}
