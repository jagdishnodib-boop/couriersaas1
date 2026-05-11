'use client';

import React, { useState } from 'react';
import { FieldValues, UseFormReturn } from 'react-hook-form';
import { BookingFormData } from './BookingEntryForm';
import { AlertCircle, Box, ChevronDown, ChevronUp } from 'lucide-react';

interface Props {
  form: UseFormReturn<BookingFormData>;
}

const commodityTypes = [
  { id: 'com-docs', value: 'documents', label: 'Documents' },
  { id: 'com-elec', value: 'electronics', label: 'Electronics' },
  { id: 'com-cloth', value: 'clothing', label: 'Clothing / Textile' },
  { id: 'com-auto', value: 'auto_parts', label: 'Auto Parts' },
  { id: 'com-pharma', value: 'pharma', label: 'Pharma / Medicine' },
  { id: 'com-food', value: 'food', label: 'Food Products' },
  { id: 'com-industrial', value: 'industrial', label: 'Industrial Goods' },
  { id: 'com-personal', value: 'personal', label: 'Personal Effects' },
  { id: 'com-other', value: 'other', label: 'Other' },
];

const packingTypes = [
  { id: 'pkt-box', value: 'box', label: 'Cardboard Box' },
  { id: 'pkt-bag', value: 'bag', label: 'Poly Bag' },
  { id: 'pkt-crate', value: 'crate', label: 'Wooden Crate' },
  { id: 'pkt-drum', value: 'drum', label: 'Drum / Barrel' },
  { id: 'pkt-envelope', value: 'envelope', label: 'Envelope' },
];

export default function PackageSection({ form }: Props) {
  const [expanded, setExpanded] = useState(true);
  const { register, watch, formState: { errors } } = form;

  const length = watch('length') || 0;
  const breadth = watch('breadth') || 0;
  const height = watch('height') || 0;
  const actualWeight = watch('actualWeight') || 0;

  const volumetricWeight = (length * breadth * height) / 5000;
  const chargeableWeight = Math.max(actualWeight, volumetricWeight);

  return (
    <div className="card-base overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-muted/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
            <Box size={16} className="text-amber-700" />
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold text-foreground">Package Details</p>
            <p className="text-xs text-muted-foreground">Weight, dimensions, commodity type</p>
          </div>
        </div>
        {expanded ? <ChevronUp size={18} className="text-muted-foreground" /> : <ChevronDown size={18} className="text-muted-foreground" />}
      </button>

      {expanded && (
        <div className="px-5 pb-5 border-t border-border space-y-4 pt-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {/* Pieces */}
            <div>
              <label htmlFor="pieces" className="label-field">No. of Pieces *</label>
              <input
                id="pieces"
                type="number"
                min={1}
                placeholder="1"
                className={`input-field font-tabular ${errors.pieces ? 'input-error' : ''}`}
                {...register('pieces', {
                  required: 'Required',
                  min: { value: 1, message: 'Min 1 piece' },
                  valueAsNumber: true,
                })}
              />
              {errors.pieces && <p className="error-text"><AlertCircle size={12} />{errors.pieces.message}</p>}
            </div>

            {/* Actual Weight */}
            <div>
              <label htmlFor="actualWeight" className="label-field">Actual Weight *</label>
              <div className="relative">
                <input
                  id="actualWeight"
                  type="number"
                  step="0.1"
                  min={0.1}
                  placeholder="0.0"
                  className={`input-field pr-8 font-tabular ${errors.actualWeight ? 'input-error' : ''}`}
                  {...register('actualWeight', {
                    required: 'Weight is required',
                    min: { value: 0.1, message: 'Min 0.1 kg' },
                    valueAsNumber: true,
                  })}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">kg</span>
              </div>
              {errors.actualWeight && <p className="error-text"><AlertCircle size={12} />{errors.actualWeight.message}</p>}
            </div>

            {/* Length */}
            <div>
              <label htmlFor="length" className="label-field">Length</label>
              <div className="relative">
                <input
                  id="length"
                  type="number"
                  min={0}
                  placeholder="0"
                  className="input-field pr-8 font-tabular"
                  {...register('length', { valueAsNumber: true, min: 0 })}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">cm</span>
              </div>
            </div>

            {/* Breadth */}
            <div>
              <label htmlFor="breadth" className="label-field">Breadth</label>
              <div className="relative">
                <input
                  id="breadth"
                  type="number"
                  min={0}
                  placeholder="0"
                  className="input-field pr-8 font-tabular"
                  {...register('breadth', { valueAsNumber: true, min: 0 })}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">cm</span>
              </div>
            </div>

            {/* Height */}
            <div>
              <label htmlFor="height" className="label-field">Height</label>
              <div className="relative">
                <input
                  id="height"
                  type="number"
                  min={0}
                  placeholder="0"
                  className="input-field pr-8 font-tabular"
                  {...register('height', { valueAsNumber: true, min: 0 })}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">cm</span>
              </div>
            </div>

            {/* Declared Value */}
            <div>
              <label htmlFor="declaredValue" className="label-field">Declared Value *</label>
              <p className="helper-text -mt-1 mb-1">For insurance & customs</p>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">₹</span>
                <input
                  id="declaredValue"
                  type="number"
                  min={0}
                  placeholder="0"
                  className={`input-field pl-7 font-tabular ${errors.declaredValue ? 'input-error' : ''}`}
                  {...register('declaredValue', {
                    required: 'Declared value is required',
                    min: { value: 0, message: 'Must be 0 or more' },
                    valueAsNumber: true,
                  })}
                />
              </div>
              {errors.declaredValue && <p className="error-text"><AlertCircle size={12} />{errors.declaredValue.message}</p>}
            </div>
          </div>

          {/* Volumetric Weight Calculator */}
          {(length > 0 || breadth > 0 || height > 0) && (
            <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-xl">
              <p className="text-xs font-semibold text-primary mb-2">Weight Calculation</p>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xs text-muted-foreground">Actual</p>
                  <p className="text-sm font-bold text-foreground font-tabular">{actualWeight.toFixed(2)} kg</p>
                </div>
                <div>
                  <p className="text-2xs text-muted-foreground">Volumetric</p>
                  <p className="text-sm font-bold text-foreground font-tabular">{volumetricWeight.toFixed(2)} kg</p>
                </div>
                <div className="bg-primary/10 rounded-lg py-1">
                  <p className="text-2xs text-primary font-semibold">Chargeable</p>
                  <p className="text-sm font-bold text-primary font-tabular">{chargeableWeight.toFixed(2)} kg</p>
                </div>
              </div>
              <p className="text-2xs text-muted-foreground mt-2">
                Formula: L×B×H ÷ 5000 = {length}×{breadth}×{height} ÷ 5000
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Commodity Type */}
            <div>
              <label htmlFor="commodityType" className="label-field">Commodity Type *</label>
              <select
                id="commodityType"
                className={`input-field ${errors.commodityType ? 'input-error' : ''}`}
                {...register('commodityType', { required: 'Commodity type is required' })}
              >
                <option value="">Select commodity</option>
                {commodityTypes.map((c) => (
                  <option key={c.id} value={c.value}>{c.label}</option>
                ))}
              </select>
              {errors.commodityType && <p className="error-text"><AlertCircle size={12} />{errors.commodityType.message}</p>}
            </div>

            {/* Packing Type */}
            <div>
              <label htmlFor="packingType" className="label-field">Packing Type *</label>
              <select
                id="packingType"
                className={`input-field ${errors.packingType ? 'input-error' : ''}`}
                {...register('packingType', { required: 'Packing type is required' })}
              >
                {packingTypes.map((p) => (
                  <option key={p.id} value={p.value}>{p.label}</option>
                ))}
              </select>
            </div>

            {/* Fragile */}
            <div className="flex items-center gap-3 sm:col-span-2">
              <input
                id="isFragile"
                type="checkbox"
                className="w-4 h-4 rounded border-input text-primary focus:ring-primary"
                {...register('isFragile')}
              />
              <label htmlFor="isFragile" className="text-sm font-medium text-foreground cursor-pointer">
                Mark as fragile — handle with care
              </label>
            </div>

            {/* Special Instructions */}
            <div className="sm:col-span-2">
              <label htmlFor="specialInstructions" className="label-field">Special Instructions</label>
              <textarea
                id="specialInstructions"
                rows={2}
                placeholder="e.g. Keep upright, do not stack, temperature sensitive..."
                className="input-field resize-none"
                {...register('specialInstructions')}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}