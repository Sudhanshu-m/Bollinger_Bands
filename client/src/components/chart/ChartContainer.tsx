import React, { useEffect, useRef, useState } from 'react';
import { init, dispose } from 'klinecharts';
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

  // Initialize chart
  useEffect(() => {
    if (!chartRef.current) return;

    try {
      const chart = init(chartRef.current);
      chartInstanceRef.current = chart;

      // Configure chart options
      chart.applyOptions({
        grid: {
          show: true,
          horizontal: {
            show: true,
            size: 1,
            color: 'rgba(255, 255, 255, 0.1)',
            style: 'solid',
          },
          vertical: {
            show: true,
            size: 1,
            color: 'rgba(255, 255, 255, 0.1)',
            style: 'solid',
          }
        },
        candle: {
          margin: {
            top: 0.2,
            bottom: 0.1
          },
          type: 'candle_solid',
          bar: {
            upColor: 'hsl(var(--chart-up))',
            downColor: 'hsl(var(--chart-down))',
            noChangeColor: 'hsl(var(--muted-foreground))',
          },
          tooltip: {
            showRule: 'follow_cross',
            showType: 'standard',
            labels: ['Time', 'Open', 'High', 'Low', 'Close', 'Volume'],
          }
        },
        crosshair: {
          show: true,
          horizontal: {
            show: true,
            line: {
              show: true,
              style: 'dash',
              dashValue: [4, 2],
              size: 1,
              color: 'rgba(255, 255, 255, 0.5)',
            },
            text: {
              show: true,
              color: 'hsl(var(--foreground))',
              size: 12,
              family: 'Inter',
              weight: 'normal',
              borderShow: true,
              borderColor: 'hsl(var(--border))',
              borderSize: 1,
              borderRadius: 2,
              paddingLeft: 4,
              paddingRight: 4,
              paddingTop: 2,
              paddingBottom: 2,
              backgroundColor: 'hsl(var(--background))',
            }
          },
          vertical: {
            show: true,
            line: {
              show: true,
              style: 'dash',
              dashValue: [4, 2],
              size: 1,
              color: 'rgba(255, 255, 255, 0.5)',
            },
            text: {
              show: true,
              color: 'hsl(var(--foreground))',
              size: 12,
              family: 'Inter',
              weight: 'normal',
              borderShow: true,
              borderColor: 'hsl(var(--border))',
              borderSize: 1,
              borderRadius: 2,
              paddingLeft: 4,
              paddingRight: 4,
              paddingTop: 2,
              paddingBottom: 2,
              backgroundColor: 'hsl(var(--background))',
            }
          }
        }
      });

      // Set up crosshair event listener for hover data
      chart.subscribeAction('crosshairChange', (data: any) => {
        if (data && onHover) {
          const index = data.dataIndex;
          if (index >= 0 && index < data.length && index < bollingerBands.length) {
            onHover({
              candle: data[index],
              bb: bollingerBands[index]
            });
          } else {
            onHover(null);
          }
        }
      });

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

  // Update chart data
  useEffect(() => {
    if (!chartInstanceRef.current || !data.length) return;

    try {
      // Convert data to KLineCharts format
      const klineData = data.map((candle, index) => ({
        timestamp: candle.timestamp,
        open: candle.open,
        high: candle.high,
        low: candle.low,
        close: candle.close,
        volume: candle.volume,
        turnover: candle.volume * candle.close,
      }));

      chartInstanceRef.current.applyNewData(klineData);
    } catch (error) {
      console.error('Failed to update chart data:', error);
    }
  }, [data]);

  // Update Bollinger Bands indicator
  useEffect(() => {
    if (!chartInstanceRef.current || !bollingerBands.length) return;

    try {
      // Remove existing Bollinger Bands
      chartInstanceRef.current.removeIndicator('main', 'BB');

      // Create custom Bollinger Bands indicator
      const bbIndicator = {
        name: 'BB',
        shortName: 'BB',
        series: 'main',
        calcParams: [],
        plots: [
          {
            key: 'upper',
            title: 'Upper',
            type: 'line',
            color: style.upperColor,
            isStroke: style.upperVisible,
            strokeWidth: style.upperLineWidth,
            dashValue: style.upperLineStyle === 'dashed' ? [5, 5] : 
                      style.upperLineStyle === 'dotted' ? [2, 2] : undefined,
          },
          {
            key: 'basis',
            title: 'Basis',
            type: 'line',
            color: style.basisColor,
            isStroke: style.basisVisible,
            strokeWidth: style.basisLineWidth,
            dashValue: style.basisLineStyle === 'dashed' ? [5, 5] : 
                      style.basisLineStyle === 'dotted' ? [2, 2] : undefined,
          },
          {
            key: 'lower',
            title: 'Lower',
            type: 'line',
            color: style.lowerColor,
            isStroke: style.lowerVisible,
            strokeWidth: style.lowerLineWidth,
            dashValue: style.lowerLineStyle === 'dashed' ? [5, 5] : 
                      style.lowerLineStyle === 'dotted' ? [2, 2] : undefined,
          },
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
        },
        regeneratePlots: (params: any) => {
          return [
            {
              key: 'upper',
              title: 'Upper',
              type: 'line',
              color: style.upperColor,
              isStroke: style.upperVisible,
              strokeWidth: style.upperLineWidth,
              dashValue: style.upperLineStyle === 'dashed' ? [5, 5] : 
                        style.upperLineStyle === 'dotted' ? [2, 2] : undefined,
            },
            {
              key: 'basis',
              title: 'Basis',
              type: 'line',
              color: style.basisColor,
              isStroke: style.basisVisible,
              strokeWidth: style.basisLineWidth,
              dashValue: style.basisLineStyle === 'dashed' ? [5, 5] : 
                        style.basisLineStyle === 'dotted' ? [2, 2] : undefined,
            },
            {
              key: 'lower',
              title: 'Lower',
              type: 'line',
              color: style.lowerColor,
              isStroke: style.lowerVisible,
              strokeWidth: style.lowerLineWidth,
              dashValue: style.lowerLineStyle === 'dashed' ? [5, 5] : 
                        style.lowerLineStyle === 'dotted' ? [2, 2] : undefined,
            },
          ];
        }
      };

      // Add background fill if enabled
      if (style.backgroundVisible) {
        bbIndicator.plots.push({
          key: 'fill',
          title: '',
          type: 'area',
          color: style.backgroundColor,
          isStroke: false,
          fillOpacity: style.backgroundOpacity / 100,
        } as any);
      }

      chartInstanceRef.current.addIndicator(bbIndicator, true, { id: 'BB' });
    } catch (error) {
      console.error('Failed to update Bollinger Bands indicator:', error);
    }
  }, [bollingerBands, style]);

  // Update volume visibility
  useEffect(() => {
    if (!chartInstanceRef.current) return;

    try {
      if (showVolume) {
        chartInstanceRef.current.createIndicator('VOL', false, { id: 'volume' });
      } else {
        chartInstanceRef.current.removeIndicator('volume', 'VOL');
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
              onClick={() => chartInstanceRef.current?.getChart().zoomAtDataIndex(0, data.length - 1)}
              data-testid="button-reset-zoom"
            >
              <ExpandIcon className="h-4 w-4 text-muted-foreground" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="p-2 hover:bg-muted"
              title="Screenshot"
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
