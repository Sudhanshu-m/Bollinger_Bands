import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BollingerBandsSettings, BollingerBandsStyle } from '../../types/chart';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: BollingerBandsSettings;
  style: BollingerBandsStyle;
  onSettingsChange: (settings: BollingerBandsSettings) => void;
  onStyleChange: (style: BollingerBandsStyle) => void;
  onApply: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  style,
  onSettingsChange,
  onStyleChange,
  onApply,
}) => {
  const [localSettings, setLocalSettings] = useState<BollingerBandsSettings>(settings);
  const [localStyle, setLocalStyle] = useState<BollingerBandsStyle>(style);

  const handleSettingsChange = (key: keyof BollingerBandsSettings, value: any) => {
    const newSettings = { ...localSettings, [key]: value };
    setLocalSettings(newSettings);
    onSettingsChange(newSettings);
  };

  const handleStyleChange = (key: keyof BollingerBandsStyle, value: any) => {
    const newStyle = { ...localStyle, [key]: value };
    setLocalStyle(newStyle);
    onStyleChange(newStyle);
  };

  const handleApply = () => {
    onApply();
    onClose();
  };

  const handleCancel = () => {
    setLocalSettings(settings);
    setLocalStyle(style);
    onClose();
  };

  const resetToDefaults = () => {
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
    
    setLocalSettings(defaultSettings);
    setLocalStyle(defaultStyle);
    onSettingsChange(defaultSettings);
    onStyleChange(defaultStyle);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl" data-testid="modal-settings">
        <DialogHeader>
          <DialogTitle>Bollinger Bands Settings</DialogTitle>
          <p className="text-sm text-muted-foreground">
            Configure indicator parameters and appearance
          </p>
        </DialogHeader>
        
        <Tabs defaultValue="inputs" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="inputs" data-testid="tab-inputs">Inputs</TabsTrigger>
            <TabsTrigger value="style" data-testid="tab-style">Style</TabsTrigger>
          </TabsList>
          
          <TabsContent value="inputs" className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              {/* Length Setting */}
              <div className="space-y-2">
                <Label htmlFor="length">Length</Label>
                <Input
                  id="length"
                  type="number"
                  min="1"
                  max="200"
                  value={localSettings.length}
                  onChange={(e) => handleSettingsChange('length', parseInt(e.target.value))}
                  data-testid="input-length"
                />
                <p className="text-xs text-muted-foreground">
                  Number of periods for moving average calculation
                </p>
              </div>
              
              {/* MA Type Setting */}
              <div className="space-y-2">
                <Label>MA Type</Label>
                <Select
                  value={localSettings.maType}
                  onValueChange={(value: 'SMA' | 'EMA' | 'WMA') => handleSettingsChange('maType', value)}
                >
                  <SelectTrigger data-testid="select-matype">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="SMA">SMA (Simple)</SelectItem>
                    <SelectItem value="EMA">EMA (Exponential)</SelectItem>
                    <SelectItem value="WMA">WMA (Weighted)</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  Moving average calculation method
                </p>
              </div>
              
              {/* Source Setting */}
              <div className="space-y-2">
                <Label>Source</Label>
                <Select
                  value={localSettings.source}
                  onValueChange={(value: any) => handleSettingsChange('source', value)}
                >
                  <SelectTrigger data-testid="select-source">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="close">Close</SelectItem>
                    <SelectItem value="open">Open</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="hl2">HL2 (High+Low)/2</SelectItem>
                    <SelectItem value="hlc3">HLC3 (High+Low+Close)/3</SelectItem>
                    <SelectItem value="ohlc4">OHLC4 (Open+High+Low+Close)/4</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  Price data source for calculations
                </p>
              </div>
              
              {/* StdDev Multiplier */}
              <div className="space-y-2">
                <Label htmlFor="stddev">StdDev Multiplier</Label>
                <Input
                  id="stddev"
                  type="number"
                  min="0.1"
                  max="5"
                  step="0.1"
                  value={localSettings.stdDevMultiplier}
                  onChange={(e) => handleSettingsChange('stdDevMultiplier', parseFloat(e.target.value))}
                  data-testid="input-stddev"
                />
                <p className="text-xs text-muted-foreground">
                  Standard deviation multiplier for band calculation
                </p>
              </div>
              
              {/* Offset Setting */}
              <div className="space-y-2">
                <Label htmlFor="offset">Offset</Label>
                <Input
                  id="offset"
                  type="number"
                  min="-50"
                  max="50"
                  value={localSettings.offset}
                  onChange={(e) => handleSettingsChange('offset', parseInt(e.target.value))}
                  data-testid="input-offset"
                />
                <p className="text-xs text-muted-foreground">
                  Shift bands by N candles (positive = right, negative = left)
                </p>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="style" className="space-y-6">
            {/* Visibility Toggles */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Visibility</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
                  <Label htmlFor="basis-visible">Basis Line</Label>
                  <Switch
                    id="basis-visible"
                    checked={localStyle.basisVisible}
                    onCheckedChange={(checked) => handleStyleChange('basisVisible', checked)}
                    data-testid="switch-basis-visible"
                  />
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
                  <Label htmlFor="upper-visible">Upper Band</Label>
                  <Switch
                    id="upper-visible"
                    checked={localStyle.upperVisible}
                    onCheckedChange={(checked) => handleStyleChange('upperVisible', checked)}
                    data-testid="switch-upper-visible"
                  />
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
                  <Label htmlFor="lower-visible">Lower Band</Label>
                  <Switch
                    id="lower-visible"
                    checked={localStyle.lowerVisible}
                    onCheckedChange={(checked) => handleStyleChange('lowerVisible', checked)}
                    data-testid="switch-lower-visible"
                  />
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
                  <Label htmlFor="background-visible">Background Fill</Label>
                  <Switch
                    id="background-visible"
                    checked={localStyle.backgroundVisible}
                    onCheckedChange={(checked) => handleStyleChange('backgroundVisible', checked)}
                    data-testid="switch-background-visible"
                  />
                </div>
              </div>
            </div>
            
            {/* Line Styles */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Line Styles</h3>
              <div className="grid grid-cols-3 gap-4">
                {/* Basis Line Style */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium text-muted-foreground">Basis Line</Label>
                  <div className="space-y-2">
                    <input
                      type="color"
                      value={localStyle.basisColor}
                      onChange={(e) => handleStyleChange('basisColor', e.target.value)}
                      className="w-full h-10 rounded-lg border border-border bg-input"
                      data-testid="input-basis-color"
                    />
                    <Select
                      value={localStyle.basisLineStyle}
                      onValueChange={(value: any) => handleStyleChange('basisLineStyle', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="solid">Solid</SelectItem>
                        <SelectItem value="dashed">Dashed</SelectItem>
                        <SelectItem value="dotted">Dotted</SelectItem>
                      </SelectContent>
                    </Select>
                    <div className="space-y-1">
                      <Slider
                        value={[localStyle.basisLineWidth]}
                        onValueChange={([value]) => handleStyleChange('basisLineWidth', value)}
                        min={1}
                        max={5}
                        step={1}
                        className="w-full"
                        data-testid="slider-basis-width"
                      />
                      <span className="text-xs text-muted-foreground">
                        Width: {localStyle.basisLineWidth}px
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* Upper Band Style */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium text-muted-foreground">Upper Band</Label>
                  <div className="space-y-2">
                    <input
                      type="color"
                      value={localStyle.upperColor}
                      onChange={(e) => handleStyleChange('upperColor', e.target.value)}
                      className="w-full h-10 rounded-lg border border-border bg-input"
                      data-testid="input-upper-color"
                    />
                    <Select
                      value={localStyle.upperLineStyle}
                      onValueChange={(value: any) => handleStyleChange('upperLineStyle', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="solid">Solid</SelectItem>
                        <SelectItem value="dashed">Dashed</SelectItem>
                        <SelectItem value="dotted">Dotted</SelectItem>
                      </SelectContent>
                    </Select>
                    <div className="space-y-1">
                      <Slider
                        value={[localStyle.upperLineWidth]}
                        onValueChange={([value]) => handleStyleChange('upperLineWidth', value)}
                        min={1}
                        max={5}
                        step={1}
                        className="w-full"
                        data-testid="slider-upper-width"
                      />
                      <span className="text-xs text-muted-foreground">
                        Width: {localStyle.upperLineWidth}px
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* Lower Band Style */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium text-muted-foreground">Lower Band</Label>
                  <div className="space-y-2">
                    <input
                      type="color"
                      value={localStyle.lowerColor}
                      onChange={(e) => handleStyleChange('lowerColor', e.target.value)}
                      className="w-full h-10 rounded-lg border border-border bg-input"
                      data-testid="input-lower-color"
                    />
                    <Select
                      value={localStyle.lowerLineStyle}
                      onValueChange={(value: any) => handleStyleChange('lowerLineStyle', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="solid">Solid</SelectItem>
                        <SelectItem value="dashed">Dashed</SelectItem>
                        <SelectItem value="dotted">Dotted</SelectItem>
                      </SelectContent>
                    </Select>
                    <div className="space-y-1">
                      <Slider
                        value={[localStyle.lowerLineWidth]}
                        onValueChange={([value]) => handleStyleChange('lowerLineWidth', value)}
                        min={1}
                        max={5}
                        step={1}
                        className="w-full"
                        data-testid="slider-lower-width"
                      />
                      <span className="text-xs text-muted-foreground">
                        Width: {localStyle.lowerLineWidth}px
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Background Fill Settings */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Background Fill</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-muted-foreground">Fill Color</Label>
                  <input
                    type="color"
                    value={localStyle.backgroundColor}
                    onChange={(e) => handleStyleChange('backgroundColor', e.target.value)}
                    className="w-full h-10 rounded-lg border border-border bg-input"
                    data-testid="input-background-color"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-muted-foreground">Opacity</Label>
                  <div className="space-y-1">
                    <Slider
                      value={[localStyle.backgroundOpacity]}
                      onValueChange={([value]) => handleStyleChange('backgroundOpacity', value)}
                      min={0}
                      max={100}
                      step={1}
                      className="w-full"
                      data-testid="slider-background-opacity"
                    />
                    <span className="text-xs text-muted-foreground">
                      {localStyle.backgroundOpacity}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
        
        {/* Modal Footer */}
        <div className="flex items-center justify-between pt-6 border-t border-border">
          <Button
            variant="ghost"
            onClick={resetToDefaults}
            data-testid="button-reset-defaults"
          >
            Reset to Defaults
          </Button>
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              onClick={handleCancel}
              data-testid="button-cancel"
            >
              Cancel
            </Button>
            <Button
              onClick={handleApply}
              data-testid="button-apply"
            >
              Apply Changes
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
