import { OHLCV } from '../types/chart';

// Generate realistic Bitcoin price data for the last 200 hours
export const generateDemoData = (): OHLCV[] => {
  const data: OHLCV[] = [];
  const now = Date.now();
  const hourInMs = 60 * 60 * 1000;
  
  // Starting price around $43,000
  let basePrice = 43000;
  
  for (let i = 199; i >= 0; i--) {
    const timestamp = now - (i * hourInMs);
    
    // Add some realistic price movement
    const volatility = 0.02; // 2% volatility
    const trend = Math.sin(i / 20) * 0.001; // Slight trending
    const randomWalk = (Math.random() - 0.5) * volatility;
    
    basePrice *= (1 + trend + randomWalk);
    
    // Generate OHLC based on the base price
    const open = basePrice;
    const priceRange = basePrice * 0.01; // 1% range for high/low
    
    const high = open + (Math.random() * priceRange);
    const low = open - (Math.random() * priceRange);
    const close = low + (Math.random() * (high - low));
    
    // Volume between 100-1000 BTC
    const volume = 100 + Math.random() * 900;
    
    data.push({
      timestamp,
      open: Number(open.toFixed(2)),
      high: Number(high.toFixed(2)),
      low: Number(low.toFixed(2)),
      close: Number(close.toFixed(2)),
      volume: Number(volume.toFixed(2))
    });
    
    basePrice = close;
  }
  
  return data;
};

export const demoData = generateDemoData();
