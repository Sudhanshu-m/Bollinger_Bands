import React, { useEffect, useRef, useState } from 'react';
import { init, dispose, registerIndicator } from 'klinecharts';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Expand, Camera, PencilIcon, ExpandIcon } from 'lucide-react';
import { OHLCV, BollingerBandsData, BollingerBandsSettings, BollingerBandsStyle } from '../../types/chart';
import { formatPrice, formatTimestamp } from '../../lib/chartUtils';

interface ChartContainerProps {
  data: OHLCV[];
  bollingerBands: BollingerBandsData[];
  settings: BollingerBandsSettings;
  style: BollingerBandsStyle;
  onHover?: (data: { candle: OHLCV; bb: BollingerBandsData } | null) => void;
}

export const ChartContainer: React.FC<ChartContainerProps> = ({
  data,
  bollingerBands,
  settings,
  style,
  onHover,
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstanceRef = useRef<any>(null);
  const [showVolume, setShowVolume] = useState(true);
  const [timeframe, setTimeframe] = useState('1h');

  // Register custom Bollinger Bands indicator
  useEffect(() => {
    const bbIndicator = {
      name: 'CUSTOM_BB',
      shortName: 'BB',
      calcParams: [
        { name: 'period', type: 'number', default: 20 },
        { name: 'multiplier', type: 'number', default: 2 }
      ],
      figures: [
        { key: 'upper', title: 'Upper', type: 'line', color: '#3b82f6' },
        { key: 'basis', title: 'Basis', type: 'line', color: '#a855f7' },
        { key: 'lower', title: 'Lower', type: 'line', color: '#ec4899' }
      ],
      calc: (dataList: any[]) => {
        return dataList.map((_, index) => {
          const bb = bollingerBands[index];
          if (!bb || isNaN(bb.upper)) {
            return { upper: null, basis: null, lower: null };
          }
          return {
            upper: bb.upper,
            basis: bb.basis,
            lower: bb.lower,
          };
        });
      }
    };

    try {
      registerIndicator(bbIndicator as any);
    } catch (error) {
      console.log('Indicator already registered:', error);
    }
  }, []);

  // Initialize chart
  useEffect(() => {
    if (!chartRef.current) return;

    try {
      const chart = init(chartRef.current);
      chartInstanceRef.current = chart;

      return () => {
        if (chartInstanceRef.current) {
          dispose(chartRef.current!);
          chartInstanceRef.current = null;
        }
      };
    } catch (error) {
      console.error('Failed to initialize chart:', error);
    }
  }, []);

  // Update chart data using basic approach
  useEffect(() => {
    if (!chartInstanceRef.current || !data.length) return;

    try {
      // Convert data to KLineCharts format
      const klineData = data.map((candle) => ({
        timestamp: candle.timestamp,
        open: candle.open,
        high: candle.high,
        low: candle.low,
        close: candle.close,
        volume: candle.volume
      }));

      // Try different methods to load data based on available API
      if (typeof chartInstanceRef.current.applyNewData === 'function') {
        chartInstanceRef.current.applyNewData(klineData);
      } else if (typeof chartInstanceRef.current.loadMore === 'function') {
        chartInstanceRef.current.loadMore(() => klineData);
      } else {
        // Fallback approach - try to find any data loading method
        console.log('Chart instance methods:', Object.keys(chartInstanceRef.current));
      }
    } catch (error) {
      console.error('Failed to update chart data:', error);
    }
  }, [data]);

  // Update Bollinger Bands indicator
  useEffect(() => {
    if (!chartInstanceRef.current || !bollingerBands.length) return;

    try {
      // Remove existing Bollinger Bands
      if (typeof chartInstanceRef.current.removeIndicator === 'function') {
        chartInstanceRef.current.removeIndicator(undefined, 'CUSTOM_BB');
      }

      // Create the custom Bollinger Bands indicator
      if (typeof chartInstanceRef.current.createIndicator === 'function') {
        chartInstanceRef.current.createIndicator('CUSTOM_BB', false, { id: 'candle_pane' });
      }
    } catch (error) {
      console.error('Failed to update Bollinger Bands indicator:', error);
    }
  }, [bollingerBands, style]);

  // Update volume visibility
  useEffect(() => {
    if (!chartInstanceRef.current) return;

    try {
      if (showVolume) {
        if (typeof chartInstanceRef.current.createIndicator === 'function') {
          chartInstanceRef.current.createIndicator('VOL', false, { id: 'volume' });
        }
      } else {
        if (typeof chartInstanceRef.current.removeIndicator === 'function') {
          chartInstanceRef.current.removeIndicator('volume', 'VOL');
        }
      }
    } catch (error) {
      console.error('Failed to update volume visibility:', error);
    }
  }, [showVolume]);

  const timeframes = ['1m', '5m', '1h', '4h', '1d'];

  return (
    <div className="flex-1 flex flex-col" data-testid="chart-container">
      {/* Chart Toolbar */}
      <div className="bg-card border-b border-border p-3 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {/* Timeframe Selector */}
          <div className="flex items-center space-x-1 bg-muted rounded-lg p-1">
            {timeframes.map((tf) => (
              <Button
                key={tf}
                variant={timeframe === tf ? "default" : "ghost"}
                size="sm"
                className="px-3 py-1 text-sm font-medium"
                onClick={() => setTimeframe(tf)}
                data-testid={`button-timeframe-${tf}`}
              >
                {tf}
              </Button>
            ))}
          </div>
          
          {/* Chart Tools */}
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              className="p-2 hover:bg-muted"
              title="Drawing Tools"
              data-testid="button-drawing-tools"
            >
              <PencilIcon className="h-4 w-4 text-muted-foreground" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="p-2 hover:bg-muted"
              title="Reset Zoom"
              onClick={() => {
                if (chartInstanceRef.current && typeof chartInstanceRef.current.zoomAtDataIndex === 'function') {
                  chartInstanceRef.current.zoomAtDataIndex(0, data.length - 1);
                }
              }}
              data-testid="button-reset-zoom"
            >
              <ExpandIcon className="h-4 w-4 text-muted-foreground" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="p-2 hover:bg-muted"
              title="Screenshot"
              onClick={() => {
                if (chartRef.current) {
                  const canvas = chartRef.current.querySelector('canvas');
                  if (canvas) {
                    const link = document.createElement('a');
                    link.download = `bollinger-bands-chart-${Date.now()}.png`;
                    link.href = canvas.toDataURL('image/png');
                    link.click();
                  }
                }
              }}
              data-testid="button-screenshot"
            >
              <Camera className="h-4 w-4 text-muted-foreground" />
            </Button>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          {/* Volume Toggle */}
          <div className="flex items-center space-x-2">
            <Switch
              id="volume-toggle"
              checked={showVolume}
              onCheckedChange={setShowVolume}
              data-testid="switch-volume"
            />
            <Label htmlFor="volume-toggle" className="text-sm text-muted-foreground">
              Volume
            </Label>
          </div>
          
          {/* Fullscreen */}
          <Button
            variant="ghost"
            size="icon"
            className="p-2 hover:bg-muted"
            title="Fullscreen"
            data-testid="button-fullscreen"
          >
            <Expand className="h-4 w-4 text-muted-foreground" />
          </Button>
        </div>
      </div>
      
      {/* Main Chart */}
      <div className="flex-1 relative bg-gradient-to-br from-background via-card to-background">
        <div
          ref={chartRef}
          className="w-full h-full"
          data-testid="kline-chart"
        />
      </div>
    </div>
  );
};