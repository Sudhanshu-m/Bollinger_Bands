import { OHLCV, BollingerBandsData, BollingerBandsSettings } from '../types/chart';

export class BollingerBandsCalculator {
  private settings: BollingerBandsSettings;

  constructor(settings: BollingerBandsSettings) {
    this.settings = settings;
  }

  updateSettings(settings: BollingerBandsSettings) {
    this.settings = settings;
  }

  private getSourceValue(candle: OHLCV): number {
    switch (this.settings.source) {
      case 'open':
        return candle.open;
      case 'high':
        return candle.high;
      case 'low':
        return candle.low;
      case 'close':
        return candle.close;
      case 'hl2':
        return (candle.high + candle.low) / 2;
      case 'hlc3':
        return (candle.high + candle.low + candle.close) / 3;
      case 'ohlc4':
        return (candle.open + candle.high + candle.low + candle.close) / 4;
      default:
        return candle.close;
    }
  }

  private calculateSMA(values: number[], period: number): number[] {
    const sma: number[] = [];
    
    for (let i = 0; i < values.length; i++) {
      if (i < period - 1) {
        sma.push(NaN);
      } else {
        const sum = values.slice(i - period + 1, i + 1).reduce((a, b) => a + b, 0);
        sma.push(sum / period);
      }
    }
    
    return sma;
  }

  private calculateEMA(values: number[], period: number): number[] {
    const ema: number[] = [];
    const multiplier = 2 / (period + 1);
    
    for (let i = 0; i < values.length; i++) {
      if (i === 0) {
        ema.push(values[i]);
      } else {
        ema.push((values[i] - ema[i - 1]) * multiplier + ema[i - 1]);
      }
    }
    
    return ema;
  }

  private calculateWMA(values: number[], period: number): number[] {
    const wma: number[] = [];
    
    for (let i = 0; i < values.length; i++) {
      if (i < period - 1) {
        wma.push(NaN);
      } else {
        let weightedSum = 0;
        let weightSum = 0;
        
        for (let j = 0; j < period; j++) {
          const weight = j + 1;
          weightedSum += values[i - period + 1 + j] * weight;
          weightSum += weight;
        }
        
        wma.push(weightedSum / weightSum);
      }
    }
    
    return wma;
  }

  private calculateMovingAverage(values: number[]): number[] {
    switch (this.settings.maType) {
      case 'EMA':
        return this.calculateEMA(values, this.settings.length);
      case 'WMA':
        return this.calculateWMA(values, this.settings.length);
      case 'SMA':
      default:
        return this.calculateSMA(values, this.settings.length);
    }
  }

  private calculateStandardDeviation(values: number[], mean: number, period: number, index: number): number {
    if (index < period - 1) return NaN;
    
    const slice = values.slice(index - period + 1, index + 1);
    const variance = slice.reduce((sum, value) => sum + Math.pow(value - mean, 2), 0) / period;
    return Math.sqrt(variance);
  }

  calculate(data: OHLCV[]): BollingerBandsData[] {
    if (data.length === 0) return [];

    const sourceValues = data.map(candle => this.getSourceValue(candle));
    const basis = this.calculateMovingAverage(sourceValues);
    
    const result: BollingerBandsData[] = [];
    
    for (let i = 0; i < data.length; i++) {
      if (isNaN(basis[i])) {
        result.push({
          upper: NaN,
          basis: NaN,
          lower: NaN
        });
      } else {
        const stdDev = this.calculateStandardDeviation(sourceValues, basis[i], this.settings.length, i);
        const deviation = stdDev * this.settings.stdDevMultiplier;
        
        // Apply offset
        const offsetIndex = i + this.settings.offset;
        if (offsetIndex >= 0 && offsetIndex < data.length) {
          result.push({
            upper: basis[i] + deviation,
            basis: basis[i],
            lower: basis[i] - deviation
          });
        } else {
          result.push({
            upper: NaN,
            basis: NaN,
            lower: NaN
          });
        }
      }
    }
    
    return result;
  }
}
