export interface OHLCV {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface BollingerBandsData {
  upper: number;
  basis: number;
  lower: number;
}

export interface BollingerBandsSettings {
  length: number;
  maType: 'SMA' | 'EMA' | 'WMA';
  source: 'close' | 'open' | 'high' | 'low' | 'hl2' | 'hlc3' | 'ohlc4';
  stdDevMultiplier: number;
  offset: number;
}

export interface BollingerBandsStyle {
  basisVisible: boolean;
  upperVisible: boolean;
  lowerVisible: boolean;
  backgroundVisible: boolean;
  basisColor: string;
  upperColor: string;
  lowerColor: string;
  backgroundColor: string;
  basisLineWidth: number;
  upperLineWidth: number;
  lowerLineWidth: number;
  basisLineStyle: 'solid' | 'dashed' | 'dotted';
  upperLineStyle: 'solid' | 'dashed' | 'dotted';
  lowerLineStyle: 'solid' | 'dashed' | 'dotted';
  backgroundOpacity: number;
}

export interface ChartData extends OHLCV {
  bollingerBands?: BollingerBandsData;
}
