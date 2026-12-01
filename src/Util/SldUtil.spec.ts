import { describe, expect, it } from 'vitest';

import {
  deconcatenateSldElements,
  getVendorOptions,
  isNil,
  sldNumberOperatorOrFunctionOrTextToGeostyler,
  takeVendorOption,
  vendorOptionToBoolean,
  vendorOptionToNumber
} from './SldUtil';

describe('isNil', () => {
  it('is defined', () => {
    expect(isNil).toBeDefined();
  });

  it('returns true for null and undefined', () => {
    expect(isNil(null)).toBe(true);
    expect(isNil(undefined)).toBe(true);
  });

  it('returns false for falsy values that are present', () => {
    expect(isNil(0)).toBe(false);
    expect(isNil(-0)).toBe(false);
    expect(isNil(NaN)).toBe(false);
    expect(isNil('')).toBe(false);
    expect(isNil(false)).toBe(false);
  });

  it('returns false for truthy values', () => {
    expect(isNil(1)).toBe(false);
    expect(isNil('a')).toBe(false);
    expect(isNil(true)).toBe(false);
    expect(isNil({})).toBe(false);
    expect(isNil([])).toBe(false);
  });

  it('returns false for GeoStylerFunction expressions', () => {
    expect(isNil({ name: 'property', args: ['size'] })).toBe(false);
  });
});

describe('sldNumberOperatorOrFunctionOrTextToGeostyler', () => {
  it('is defined', () => {
    expect(sldNumberOperatorOrFunctionOrTextToGeostyler).toBeDefined();
  });

  it('parses a plain text value', () => {
    expect(sldNumberOperatorOrFunctionOrTextToGeostyler({ '#text': 45 })).toBe(45);
  });

  it('parses a plain text value of 0', () => {
    expect(sldNumberOperatorOrFunctionOrTextToGeostyler({ '#text': 0 })).toBe(0);
  });

  it('parses a Literal value of 0', () => {
    expect(sldNumberOperatorOrFunctionOrTextToGeostyler({ Literal: [{ '#text': 0 }] })).toBe(0);
  });
});

describe('de-concatenate SldElements', () => {
  it('deconcatenateSldElements', () => {
    const sldElements = [{ 'text': 1 }, { 'text': 2 }, { 'text': 3 }, { 'text': 4 }];
    const concatenatedElement = {
      'ogc:Function': sldElements,
      ':@': {
        '@_name': 'Concatenate'
      }
    };
    const result = deconcatenateSldElements(concatenatedElement);
    expect(result).toEqual(sldElements);
  });
});

describe('getVendorOptions', () => {
  it('returns the VendorOptions by name, as text', () => {
    const elements = [
      { Fill: [] },
      { VendorOption: [{ '#text': true }], ':@': { '@_name': 'group' } },
      { VendorOption: [{ '#text': 0.2 }], ':@': { '@_name': 'goodnessOfFit' } },
      { VendorOption: [{ '#text': '2 4' }], ':@': { '@_name': 'graphic-margin' } },
      { VendorOption: [], ':@': { '@_name': 'empty' } }
    ];
    expect(getVendorOptions(elements)).toEqual({
      group: 'true',
      goodnessOfFit: '0.2',
      'graphic-margin': '2 4',
      empty: ''
    });
  });

  it('returns an empty object without VendorOptions', () => {
    expect(getVendorOptions([{ Fill: [] }])).toEqual({});
    expect(getVendorOptions(undefined as any)).toEqual({});
  });
});

describe('takeVendorOption', () => {
  it('removes a VendorOption whose value converts', () => {
    const vendorOptions = { repeat: '400', group: 'yes' };
    expect(takeVendorOption(vendorOptions, 'repeat', vendorOptionToNumber)).toBe(400);
    expect(vendorOptions).toEqual({ group: 'yes' });
  });

  it('keeps a VendorOption whose value does not convert', () => {
    const vendorOptions = { autoWrap: '${if_then_else(a, 150, 80)}' };
    expect(takeVendorOption(vendorOptions, 'autoWrap', vendorOptionToNumber)).toBeUndefined();
    expect(vendorOptions).toEqual({ autoWrap: '${if_then_else(a, 150, 80)}' });
  });

  it('returns undefined for a missing VendorOption', () => {
    expect(takeVendorOption({}, 'repeat', vendorOptionToNumber)).toBeUndefined();
  });
});

describe('vendorOptionToNumber', () => {
  it('converts numeric text only', () => {
    expect(vendorOptionToNumber('0')).toBe(0);
    expect(vendorOptionToNumber('-1.5')).toBe(-1.5);
    expect(vendorOptionToNumber('')).toBeUndefined();
    expect(vendorOptionToNumber('mbr')).toBeUndefined();
  });
});

describe('vendorOptionToBoolean', () => {
  it('converts true and false only', () => {
    expect(vendorOptionToBoolean('true')).toBe(true);
    expect(vendorOptionToBoolean('false')).toBe(false);
    expect(vendorOptionToBoolean('yes')).toBeUndefined();
  });
});
