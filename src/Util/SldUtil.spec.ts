import { describe, expect, it } from 'vitest';

import {
  deconcatenateSldElements,
  getVendorOptions,
  isNil,
  marginToVendorOption,
  sldNumberOperatorOrFunctionOrTextToGeostyler,
  vendorOptionToBoolean,
  vendorOptionToGraphicResize,
  vendorOptionToMargin,
  vendorOptionToNumber,
  vendorOptionToNumbers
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

describe('vendorOptionToNumber', () => {
  it('converts numeric text only', () => {
    expect(vendorOptionToNumber('0')).toBe(0);
    expect(vendorOptionToNumber('-1.5')).toBe(-1.5);
    expect(vendorOptionToNumber('')).toBeUndefined();
    expect(vendorOptionToNumber('mbr')).toBeUndefined();
  });
});

describe('vendorOptionToNumbers', () => {
  it('converts whitespace separated numbers', () => {
    expect(vendorOptionToNumbers('2')).toEqual([2]);
    expect(vendorOptionToNumbers(' 2  4 ')).toEqual([2, 4]);
  });

  it('returns undefined when a part is not numeric', () => {
    expect(vendorOptionToNumbers('2 ${margin}')).toBeUndefined();
    expect(vendorOptionToNumbers('')).toBeUndefined();
  });
});

describe('vendorOptionToBoolean', () => {
  it('converts true, false, yes and no like GeoServer', () => {
    expect(vendorOptionToBoolean('true')).toBe(true);
    expect(vendorOptionToBoolean('yes')).toBe(true);
    expect(vendorOptionToBoolean('FALSE')).toBe(false);
    expect(vendorOptionToBoolean('no')).toBe(false);
    expect(vendorOptionToBoolean('1')).toBeUndefined();
    expect(vendorOptionToBoolean('${group}')).toBeUndefined();
  });
});

describe('vendorOptionToGraphicResize', () => {
  it('converts the graphic-resize values in any case', () => {
    expect(vendorOptionToGraphicResize('stretch')).toBe('stretch');
    expect(vendorOptionToGraphicResize('PROPORTIONAL')).toBe('proportional');
    expect(vendorOptionToGraphicResize('fit')).toBeUndefined();
  });
});

describe('vendorOptionToMargin', () => {
  it('expands one to four values like the CSS margin', () => {
    expect(vendorOptionToMargin('2')).toEqual([2, 2, 2, 2]);
    expect(vendorOptionToMargin('2 4')).toEqual([2, 4, 2, 4]);
    expect(vendorOptionToMargin('1 2 3')).toEqual([1, 2, 3, 2]);
    expect(vendorOptionToMargin('1 2 3 4')).toEqual([1, 2, 3, 4]);
  });

  it('returns undefined for a value that is not one to four numbers', () => {
    expect(vendorOptionToMargin('2 ${margin}')).toBeUndefined();
    expect(vendorOptionToMargin('1 2 3 4 5')).toBeUndefined();
  });
});

describe('marginToVendorOption', () => {
  it('writes the shortest form', () => {
    expect(marginToVendorOption([2, 2, 2, 2])).toBe('2');
    expect(marginToVendorOption([2, 4, 2, 4])).toBe('2 4');
    expect(marginToVendorOption([1, 2, 3, 2])).toBe('1 2 3');
    expect(marginToVendorOption([1, 2, 3, 4])).toBe('1 2 3 4');
  });

  it('returns undefined when a margin is a function', () => {
    expect(marginToVendorOption([2, { name: 'property', args: ['margin'] } as any, 2, 4])).toBeUndefined();
  });
});
