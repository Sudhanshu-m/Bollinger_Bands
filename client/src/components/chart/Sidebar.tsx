import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Settings, Plus, X } from 'lucide-react';
import { BollingerBandsData } from '../../types/chart';
import { formatPrice, calculatePriceChange } from '../../lib/chartUtils';

interface SidebarProps {
  onAddIndicator: () => void;
  onOpenSettings: () => void;
  currentPrice: number;
  previousPrice: number;
  bollingerBands: BollingerBandsData | null;
}

export const Sidebar: React.FC<SidebarProps> = ({
  onAddIndicator,
  onOpenSettings,
  currentPrice,
  previousPrice,
  bollingerBands,
}) => {
  const { change, changePercent } = calculatePriceChange(currentPrice, previousPrice);
  const isPositive = change >= 0;

  return (
    <div className="w-80 bg-card border-r border-border flex flex-col" data-testid="sidebar">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-xl font-semibold">Chart Analysis</h1>
          <Button
            variant="ghost"
            size="icon"
            className="p-2 hover:bg-muted"
            onClick={onOpenSettings}
            data-testid="button-settings"
          >
            <Settings className="h-4 w-4 text-muted-foreground" />
          </Button>
        </div>
        
        {/* Symbol Info */}
        <Card className="bg-muted/30 p-3">
          <div className="flex items-center justify-between mb-1">
            <span className="font-mono text-lg font-semibold" data-testid="text-symbol">
              BTCUSDT
            </span>
            <span className="text-xs text-muted-foreground">1H</span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="font-mono text-2xl font-bold text-chart-up" data-testid="text-currentprice">
              {formatPrice(currentPrice)}
            </span>
            <span 
              className={`text-sm font-medium ${isPositive ? 'text-chart-up' : 'text-chart-down'}`}
              data-testid="text-pricechange"
            >
              {isPositive ? '+' : ''}{changePercent.toFixed(2)}%
            </span>
          </div>
        </Card>
      </div>
      
      {/* Indicators Section */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
              Indicators
            </h2>
            <Button
              onClick={onAddIndicator}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-3 py-1.5 text-sm"
              data-testid="button-add-indicator"
            >
              <Plus className="h-3 w-3 mr-2" />
              Add
            </Button>
          </div>
          
          {/* Active Indicators List */}
          <div className="space-y-3">
            {/* Bollinger Bands Indicator */}
            <Card className="bg-muted/20 p-3 border border-border/50">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-chart-basis rounded-full"></div>
                  <span className="font-medium">Bollinger Bands</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 p-1 hover:bg-muted"
                    onClick={onOpenSettings}
                    title="Settings"
                    data-testid="button-bb-settings"
                  >
                    <Settings className="h-3 w-3" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 p-1 hover:bg-muted"
                    title="Remove"
                    data-testid="button-bb-remove"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              </div>
              
              {/* Indicator Values */}
              {bollingerBands && !isNaN(bollingerBands.upper) && (
                <div className="text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Upper:</span>
                    <span className="font-mono text-chart-upper" data-testid="text-bb-upper">
                      {formatPrice(bollingerBands.upper)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Basis:</span>
                    <span className="font-mono text-chart-basis" data-testid="text-bb-basis">
                      {formatPrice(bollingerBands.basis)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Lower:</span>
                    <span className="font-mono text-chart-lower" data-testid="text-bb-lower">
                      {formatPrice(bollingerBands.lower)}
                    </span>
                  </div>
                </div>
              )}
              
              {/* Settings Preview */}
              <div className="mt-2 pt-2 border-t border-border/30 text-xs text-muted-foreground">
                Length: 20 | StdDev: 2.0 | Offset: 0
              </div>
            </Card>
          </div>
          
          {/* Add More Indicators Button */}
          <Button
            variant="outline"
            className="w-full mt-4 border-2 border-dashed border-border hover:border-primary/50 p-4 text-muted-foreground hover:text-foreground"
            onClick={onAddIndicator}
            data-testid="button-add-more-indicators"
          >
            <Plus className="h-5 w-5 mb-2" />
            <div className="text-sm">Add Technical Indicator</div>
          </Button>
        </div>
      </div>
    </div>
  );
};
