import React, { useState, useEffect, useMemo } from 'react';
import { ChartContainer } from '../components/chart/ChartContainer';
import { Sidebar } from '../components/chart/Sidebar';
import { SettingsModal } from '../components/chart/SettingsModal';
import { BollingerBandsCalculator } from '../lib/bollingerBands';
import { demoData } from '../data/demoData';
import {
  BollingerBandsSettings,
  BollingerBandsStyle,
  BollingerBandsData,
  OHLCV,
} from '../types/chart';

const defaultSettings: BollingerBandsSettings = {
  length: 20,
  maType: 'SMA',
  source: 'close',
  stdDevMultiplier: 2.0,
  offset: 0,
};

const defaultStyle: BollingerBandsStyle = {
  basisVisible: true,
  upperVisible: true,
  lowerVisible: true,
  backgroundVisible: true,
  basisColor: '#a855f7',
  upperColor: '#3b82f6',
  lowerColor: '#ec4899',
  backgroundColor: '#a855f7',
  basisLineWidth: 2,
  upperLineWidth: 2,
  lowerLineWidth: 2,
  basisLineStyle: 'solid',
  upperLineStyle: 'solid',
  lowerLineStyle: 'solid',
  backgroundOpacity: 10,
};

export default function ChartPage() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settings, setSettings] = useState<BollingerBandsSettings>(defaultSettings);
  const [style, setStyle] = useState<BollingerBandsStyle>(defaultStyle);
  const [hoverData, setHoverData] = useState<{candle: OHLCV; bb: BollingerBandsData} | null>(null);

  // Initialize Bollinger Bands calculator
  const calculator = useMemo(() => new BollingerBandsCalculator(settings), [settings]);

  // Calculate Bollinger Bands
  const bollingerBands = useMemo(() => {
    calculator.updateSettings(settings);
    return calculator.calculate(demoData);
  }, [calculator, settings]);

  // Get current and previous prices for sidebar display
  const currentPrice = demoData[demoData.length - 1]?.close || 0;
  const previousPrice = demoData[demoData.length - 2]?.close || currentPrice;
  const currentBB = bollingerBands[bollingerBands.length - 1] || null;

  const handleAddIndicator = () => {
    setIsSettingsOpen(true);
  };

  const handleOpenSettings = () => {
    setIsSettingsOpen(true);
  };

  const handleCloseSettings = () => {
    setIsSettingsOpen(false);
  };

  const handleSettingsChange = (newSettings: BollingerBandsSettings) => {
    setSettings(newSettings);
  };

  const handleStyleChange = (newStyle: BollingerBandsStyle) => {
    setStyle(newStyle);
  };

  const handleApplySettings = () => {
    // Settings are already applied via state changes
    // This is called when the user clicks "Apply Changes"
    console.log('Settings applied:', { settings, style });
  };

  const handleChartHover = (data: { candle: OHLCV; bb: BollingerBandsData } | null) => {
    setHoverData(data);
  };

  return (
    <div className="flex h-screen bg-background text-foreground" data-testid="chart-page">
      <Sidebar
        onAddIndicator={handleAddIndicator}
        onOpenSettings={handleOpenSettings}
        currentPrice={currentPrice}
        previousPrice={previousPrice}
        bollingerBands={currentBB}
      />
      
      <ChartContainer
        data={demoData}
        bollingerBands={bollingerBands}
        settings={settings}
        style={style}
        onHover={handleChartHover}
      />
      
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={handleCloseSettings}
        settings={settings}
        style={style}
        onSettingsChange={handleSettingsChange}
        onStyleChange={handleStyleChange}
        onApply={handleApplySettings}
      />
    </div>
  );
}
