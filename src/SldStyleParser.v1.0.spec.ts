/* eslint camelcase: 0 */

import * as fs from 'fs';
import SldStyleParser from './SldStyleParser';
import { beforeEach, expect, it, describe } from 'vitest';
import { XMLParser } from 'fast-xml-parser';

import geometry from '../data/styles/geometry';
import point_simplepoint from '../data/styles/point_simplepoint';
import empty_filter from '../data/styles/empty_filter';
import line_simpleline from '../data/styles/line_simpleline';
import line_perpendicularOffset from '../data/styles/line_perpendicularOffset';
import line_graphicStroke from '../data/styles/line_graphicStroke';
import line_graphicStroke_externalGraphic from '../data/styles/line_graphicStroke_externalGraphic';
import line_graphicFill from '../data/styles/line_graphicFill';
import line_graphicFill_externalGraphic from '../data/styles/line_graphicFill_externalGraphic';
import polygon_transparentpolygon from '../data/styles/polygon_transparentpolygon';
import polygon_graphicFill from '../data/styles/polygon_graphicFill';
import polygon_graphicFill_externalGraphic from '../data/styles/polygon_graphicFill_externalGraphic';
import point_geometry from '../data/styles/point_geometry';
import point_styledlabel from '../data/styles/point_styledlabel';
import point_simpleLabel from '../data/styles/point_simpleLabel';
import point_simpleLabel2 from '../data/styles/point_simpleLabel2';
import point_simplepoint_filter from '../data/styles/point_simplepoint_filter';
import point_simplepoint_filter_forceBools from '../data/styles/point_simplepoint_filter_forceBools';
import point_simplepoint_filter_forceNumerics from '../data/styles/point_simplepoint_filter_forceNumerics';
import point_simplepoint_nestedLogicalFilters from '../data/styles/point_simplepoint_nestedLogicalFilters';
import point_externalgraphic from '../data/styles/point_externalgraphic';
import point_externalgraphic_floatingPoint from '../data/styles/point_externalgraphic_floatingPoint';
import point_externalgraphic_svg from '../data/styles/point_externalgraphic_svg';
import multi_simplelineLabel from '../data/styles/multi_simplelineLabel';
import point_simplesquare from '../data/styles/point_simplesquare';
import point_simpletriangle from '../data/styles/point_simpletriangle';
import point_simplestar from '../data/styles/point_simplestar';
import point_simplecross from '../data/styles/point_simplecross';
import point_simplex from '../data/styles/point_simplex';
import point_simpleslash from '../data/styles/point_simpleslash';
import point_fontglyph from '../data/styles/point_fontglyph';
import point_styledLabel_literalOpenCurlyBraces from '../data/styles/point_styledLabel_literalOpenCurlyBraces';
import point_styledLabel_literalPlaceholder from '../data/styles/point_styledLabel_literalPlaceholder';
import point_styledLabel_elementOrder from '../data/styles/point_styledLabel_elementOrder';
import raster_simpleraster from '../data/styles/raster_simpleRaster';
import raster_complexraster from '../data/styles/raster_complexRaster';
import raster_without_opacity from '../data/styles/raster_without_opacity';
import text_pointplacement from '../data/styles/text_pointplacement';
import text_lineplacement from '../data/styles/text_lineplacement';
import unsupported_properties from '../data/styles/unsupported_properties';
import function_markSymbolizer from '../data/styles/function_markSymbolizer';
import function_filter from '../data/styles/function_filter';
import function_nested from '../data/styles/function_nested';
import functionFilterPropertyToProperty from '../data/styles/function_filter_property_to_property';
import functionFilterOgcArithmetic from '../data/styles/function_filter_ogc_arithmetic';
import functionLabelRound from '../data/styles/function_label_round';
import point_externalgraphic_inlineContent from '../data/styles/point_externalgraphic_inlineContent';
import negatedFilter from '../data/styles/negated_filter';
import symbolizer_propertyName from '../data/styles/symbolizer_propertyName';
import zero_values from '../data/styles/zero_values';
import else_filter from '../data/styles/else_filter';
import {
  GeoStylerNumberFunction,
  IconSymbolizer,
  LineSymbolizer,
  MarkSymbolizer,
  RasterSymbolizer,
  Style,
  TextSymbolizer
} from 'geostyler-style';

it('SldStyleParser is defined', () => {
  expect(SldStyleParser).toBeDefined();
});

describe('SldStyleParser implements StyleParser (reading)', () => {
  let styleParser: SldStyleParser;

  beforeEach(() => {
    styleParser = new SldStyleParser({ sldVersion: '1.0.0' });
  });

  describe('#readStyle', () => {
    it('is defined', () => {
      expect(styleParser.readStyle).toBeDefined();
    });
    it('can read a SLD PointSymbolizer', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/point_simplepoint.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(point_simplepoint);
    });
    it('can read a SLD with simple negated filters', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/negated_filter.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(negatedFilter);
    });
    it('can read a SLD PropertyName as a value in the symbolizers', async() => {
      const sld = fs.readFileSync('./data/slds/1.0/symbolizer_propertyName.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(symbolizer_propertyName);
    });
    it('can read a SLD PointSymbolizer with ExternalGraphic', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/point_externalgraphic.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(point_externalgraphic);
    });
    it('can read a SLD PointSymbolizer with ExternalGraphic with floating-point values', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/point_externalgraphic_floatingPoint.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(point_externalgraphic_floatingPoint);
    });
    it('can read a SLD PointSymbolizer with ExternalGraphic svg', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/point_externalgraphic_svg.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(point_externalgraphic_svg);
    });
    it('can read a SLD PointSymbolizer with wellKnownName square', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/point_simplesquare.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(point_simplesquare);
    });
    it('can read a SLD PointSymbolizer with wellKnownName triangle', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/point_simpletriangle.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(point_simpletriangle);
    });
    it('can read a SLD PointSymbolizer with wellKnownName star', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/point_simplestar.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(point_simplestar);
    });
    it('can read a SLD PointSymbolizer with wellKnownName cross', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/point_simplecross.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(point_simplecross);
    });
    it('can read a SLD PointSymbolizer with wellKnownName x', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/point_simplex.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(point_simplex);
    });
    it('can read a SLD PointSymbolizer with wellKnownName shape://slash', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/point_simpleslash.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(point_simpleslash);
    });
    it('can read a SLD PointSymbolizer with wellKnownName using a font glyph (starting with ttf://)', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/point_fontglyph.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(point_fontglyph);
    });
    it('can read a SLD LineSymbolizer', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/line_simpleline.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(line_simpleline);
    });
    it('can read a SLD with an ElseFilter', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/else_filter.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(else_filter);
    });
    it('can read a SLD LineSymbolizer with Perpendicular Offset', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/line_perpendicularOffset.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(line_perpendicularOffset);
    });
    it('can read a SLD with zero values (Rotation, Size, Halo, PerpendicularOffset, MinScaleDenominator)',
      async () => {
        const sld = fs.readFileSync('./data/slds/1.0/zero_values.sld', 'utf8');
        const { output: geoStylerStyle } = await styleParser.readStyle(sld);
        expect(geoStylerStyle).toBeDefined();
        expect(geoStylerStyle).toEqual(zero_values);
      });
    it('can read a SLD LineSymbolizer with GraphicStroke', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/line_graphicStroke.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(line_graphicStroke);
    });
    it('can read a SLD LineSymbolizer with GraphicStroke and ExternalGraphic', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/line_graphicStroke_externalGraphic.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(line_graphicStroke_externalGraphic);
    });
    it('can read a SLD LineSymbolizer with GraphicFill', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/line_graphicFill.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(line_graphicFill);
    });
    it('can read a SLD LineSymbolizer with GraphicFill and ExternalGraphic', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/line_graphicFill_externalGraphic.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(line_graphicFill_externalGraphic);
    });
    it('can read a SLD PolygonSymbolizer', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/polygon_transparentpolygon.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(polygon_transparentpolygon);
    });
    it('can read a SLD PolygonSymbolizer with GraphicFill', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/polygon_graphicFill.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(polygon_graphicFill);
    });
    it('can read a SLD PolygonSymbolizer with GraphicFill and ExternalGraphic', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/polygon_graphicFill_externalGraphic.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(polygon_graphicFill_externalGraphic);
    });
    it('can read a SLD Symbolizer with a geometry', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/point_geometry.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(point_geometry);
    });
    it('can read a SLD TextSymbolizer', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/point_styledlabel.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(point_styledlabel);
    });
    it('can read a SLD TextSymbolizer with a static label', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/point_simpleLabel.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(point_simpleLabel);
    });
    it('can read a SLD TextSymbolizer with point placement', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/text_pointplacement.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(text_pointplacement);
    });
    it('can read a SLD TextSymbolizer with line placement', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/text_lineplacement.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(text_lineplacement);
    });
    it('can read a SLD TextSymbolizer with a static label and styling', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/point_simpleLabel2.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(point_simpleLabel2);
    });
    it('can read a SLD with a function label with rounded value', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/function_label_round.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(functionLabelRound);
    });
    it('can read a simple SLD RasterSymbolizer', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/raster_simpleRaster.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(raster_simpleraster);
    });
    it('can read a complex SLD RasterSymbolizer', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/raster_complexRaster.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(raster_complexraster);
    });
    it('can read a SLD RasterSymbolizer without opacity', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/raster_without_opacity.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(raster_without_opacity);
    });
    it('can read a SLD style with a filter', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/point_simplepoint_filter.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(point_simplepoint_filter);
    });
    it('can read a SLD style with nested logical filters', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/point_simplepoint_nestedLogicalFilters.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(point_simplepoint_nestedLogicalFilters);
    });
    it('can read a SLD with nested property-to-property comparison filters', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/function_filter_property_to_property.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(functionFilterPropertyToProperty);
    });
    it('can read an SLD with OGC arithmetic functions in a filter', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/function_filter_ogc_arithmetic.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(functionFilterOgcArithmetic);
    });
    it('can read a SLD style with multiple symbolizers in one Rule', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/multi_simplelineLabel.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(multi_simplelineLabel);
    });
    it('can read a SLD style with a styled label containing a PropertyName and a Literal', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/point_styledLabel_literalPlaceholder.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(point_styledLabel_literalPlaceholder);
    });
    it('can read a SLD style with a styled label and preserve its order', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/point_styledLabel_elementOrder.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(point_styledLabel_elementOrder);
    });

    it('can read a SLD with an empty filter', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/empty_filter.sld', 'utf8');
      const readResult = await styleParser.readStyle(sld);
      expect(readResult.output).toBeDefined();
      expect(readResult.output).toEqual(empty_filter);
    });

    it('can read a SLD with a simple function', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/function_markSymbolizer.sld', 'utf8');
      const readResult = await styleParser.readStyle(sld);
      expect(readResult.output).toBeDefined();
      expect(readResult.output).toEqual(function_markSymbolizer);
    });

    it('can read a SLD with a function filter using property', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/function_filter.sld', 'utf8');
      const readResult = await styleParser.readStyle(sld);
      expect(readResult.output).toBeDefined();
      expect(readResult.output).toEqual(function_filter);
    });

    it('can read a SLD with a nested function', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/function_nested.sld', 'utf8');
      const readResult = await styleParser.readStyle(sld);
      expect(readResult.output).toBeDefined();
      expect(readResult.output).toEqual(function_nested);
    });

    it('can read a SLD with geometries', async () => {
      const sld = fs.readFileSync('./data/slds/1.0/geometry.sld', 'utf8');
      const readResult = await styleParser.readStyle(sld);
      expect(readResult.output).toBeDefined();
      expect(readResult.output).toEqual(geometry);
    });

    describe(('displays error messages'), () => {
      describe('in English (default locale)', () => {
        it('unknown WellknownName', async () => {
          const sld = fs.readFileSync('./data/slds/1.0/unknown_wellknownname.sld', 'utf8');
          const readResult = await styleParser.readStyle(sld);

          expect(readResult.errors).toBeDefined();
          expect(readResult.errors?.[0].message.toString())
            .toEqual('MarkSymbolizer cannot be parsed. WellKnownName pin is not supported.');
        });
      });

      describe('in French (default messages of the parser)', () => {
        it('unknown WellknownName', async () => {
          styleParser = new SldStyleParser({
            locale: 'fr'
          });

          const sld = fs.readFileSync('./data/slds/1.0/unknown_wellknownname.sld', 'utf8');
          const readResult = await styleParser.readStyle(sld);

          expect(readResult.errors).toBeDefined();
          expect(readResult.errors?.[0].message.toString())
            .toEqual(
              'Échec de lecture du symbole de type MarkSymbolizer. Le WellKnownName pin n\'est pas supporté.'
            );
        });
      });

      describe('in French (user defined messages)', () => {
        it('unknown WellknownName', async () => {
          styleParser = new SldStyleParser({
            locale: 'fr',
            translations: {
              fr: {
                marksymbolizerParseFailedUnknownWellknownName: ({ wellKnownName }) =>
                  `Echec de lecture de MarkSymbolizer. WellKnownName ${wellKnownName} inconnu.`,
              }
            }
          });

          const sld = fs.readFileSync('./data/slds/1.0/unknown_wellknownname.sld', 'utf8');
          const readResult = await styleParser.readStyle(sld);

          expect(readResult.errors).toBeDefined();
          expect(readResult.errors?.[0].message.toString())
            .toEqual('Echec de lecture de MarkSymbolizer. WellKnownName pin inconnu.');
        });
      });

    });

    describe('#getFilterFromOperatorAndComparison', () => {
      it('is defined', () => {
        expect(styleParser.getFilterFromOperatorAndComparison).toBeDefined();
      });
    });

    describe('#getFilterFromRule', () => {
      it('is defined', () => {
        expect(styleParser.getFilterFromRule).toBeDefined();
      });
    });

    describe('#getScaleDenominatorFromRule', () => {
      it('is defined', () => {
        expect(styleParser.getScaleDenominatorFromRule).toBeDefined();
      });
    });

    describe('#getPointSymbolizerFromSldSymbolizer', () => {
      it('is defined', () => {
        expect(styleParser.getPointSymbolizerFromSldSymbolizer).toBeDefined();
      });
    });

    describe('#getLineSymbolizerFromSldSymbolizer', () => {
      it('is defined', () => {
        expect(styleParser.getLineSymbolizerFromSldSymbolizer).toBeDefined();
      });
    });

    describe('#getFillSymbolizerFromSldSymbolizer', () => {
      it('is defined', () => {
        expect(styleParser.getFillSymbolizerFromSldSymbolizer).toBeDefined();
      });
    });

    describe('#getTextSymbolizerFromSldSymbolizer', () => {
      it('is defined', () => {
        expect(styleParser.getTextSymbolizerFromSldSymbolizer).toBeDefined();
      });
    });

    describe('#getRasterSymbolizerFromSldSymbolizer', () => {
      it('is defined', () => {
        expect(styleParser.getRasterSymbolizerFromSldSymbolizer).toBeDefined();
      });
    });

    describe('#getSymbolizersFromRule', () => {
      it('is defined', () => {
        expect(styleParser.getSymbolizersFromRule).toBeDefined();
      });
    });

    describe('#getRulesFromSldObject', () => {
      it('is defined', () => {
        expect(styleParser.getRulesFromSldObject).toBeDefined();
      });
    });

    describe('#sldObjectToGeoStylerStyle', () => {
      it('is defined', () => {
        expect(styleParser.sldObjectToGeoStylerStyle).toBeDefined();
      });
    });

    describe('#getTextSymbolizerLabelFromSldSymbolizer', () => {
      it('is defined', () => {
        expect(styleParser.getTextSymbolizerLabelFromSldSymbolizer).toBeDefined();
      });
    });
  });
});

describe('SldStyleParser implements StyleParser (writing)', () => {
  let styleParser: SldStyleParser;

  beforeEach(() => {
    styleParser = new SldStyleParser();
  });

  describe('#writeStyle', () => {
    it('is defined', () => {
      expect(styleParser.writeStyle).toBeDefined();
    });

    it('writes a comparison with a function as a comparison operator, which GeoServer reads as a filter', async () => {
      const { output: sldString } = await styleParser.writeStyle(function_filter);
      expect(sldString).toContain('<ogc:PropertyIsEqualTo><ogc:Function name="between">');
      expect(sldString).not.toContain('name="equalTo"');
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(function_filter);
    });

    it('reads back a PropertyIsBetween with functions as its expression and boundaries', async () => {
      const style: Style = {
        name: 'Between with functions',
        rules: [{
          name: 'Codes in range',
          filter: [
            '<=x<=',
            { name: 'strTrim', args: [{ name: 'property', args: ['code'] }] },
            { name: 'property', args: ['min_code'] },
            100
          ],
          symbolizers: [{ kind: 'Mark', wellKnownName: 'circle', color: '#FF0000', radius: 6 }]
        }]
      };
      const { output: sldString } = await styleParser.writeStyle(style);
      expect(sldString).toContain('<ogc:PropertyIsBetween><ogc:Function name="strTrim">');
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(style);

      const upperFunction = '<ogc:UpperBoundary><ogc:Function name="abs">'
        + '<ogc:PropertyName>max_code</ogc:PropertyName></ogc:Function></ogc:UpperBoundary>';
      const { output: upperRead } = await styleParser.readStyle(
        sldString!.replace('<ogc:UpperBoundary><ogc:Literal>100</ogc:Literal></ogc:UpperBoundary>', upperFunction)
      );
      expect(upperRead!.rules[0].filter).toEqual([
        '<=x<=',
        { name: 'strTrim', args: [{ name: 'property', args: ['code'] }] },
        { name: 'property', args: ['min_code'] },
        { name: 'abs', args: [{ name: 'property', args: ['max_code'] }] }
      ]);
    });

    it('writes the property of a comparison with a function on the other side as a PropertyName', async () => {
      const style: Style = {
        name: 'Function on the right side',
        rules: [{
          name: 'Upper case code',
          filter: ['==', 'code', { name: 'strToUpperCase', args: [{ name: 'property', args: ['code'] }] }],
          symbolizers: [{ kind: 'Mark', wellKnownName: 'circle', color: '#FF0000', radius: 6 }]
        }]
      };
      const { output: sldString } = await styleParser.writeStyle(style);
      expect(sldString).toContain(
        '<ogc:PropertyIsEqualTo><ogc:PropertyName>code</ogc:PropertyName><ogc:Function name="strToUpperCase">'
      );
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(style);
    });

    it('can write a SLD PointSymbolizer', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(point_simplepoint);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(point_simplepoint);
    });
    it('can write a SLD with simple negated filters', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(negatedFilter);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(negatedFilter);
    });
    it('can write a SLD PropertyName as a value in the symbolizers', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(symbolizer_propertyName);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(symbolizer_propertyName);
    });
    it('can write a SLD PointSymbolizer with ExternalGraphic', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(point_externalgraphic);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toHaveLength(1);
      expect(unsupportedProperties).toBeDefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(point_externalgraphic);
    });
    it('can write a SLD PointSymbolizer with ExternalGraphic but ignore inlineContent', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(point_externalgraphic_inlineContent);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toHaveLength(1);
      expect(unsupportedProperties).toBeDefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      // Check the image is not included in the output.
      const symbolizer = readStyle?.rules[0]?.symbolizers[0] as IconSymbolizer | undefined;
      expect(symbolizer).toBeDefined();
      expect(symbolizer?.image).toBeUndefined();
    });
    it('can write a SLD PointSymbolizer with ExternalGraphic svg', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(point_externalgraphic_svg);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toHaveLength(1);
      expect(unsupportedProperties).toBeDefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(point_externalgraphic_svg);
    });
    it('can write a SLD PointSymbolizer with wellKnownName square', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(point_simplesquare);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(point_simplesquare);
    });
    it('can write a SLD PointSymbolizer with wellKnownName triangle', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(point_simpletriangle);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(point_simpletriangle);
    });
    it('can write a SLD PointSymbolizer with wellKnownName star', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(point_simplestar);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(point_simplestar);
    });
    it('can write a SLD PointSymbolizer with wellKnownName cross', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(point_simplecross);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(point_simplecross);
    });
    it('can write a SLD PointSymbolizer with wellKnownName x', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(point_simplex);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(point_simplex);
    });
    it('can write a SLD PointSymbolizer with wellKnownName shape://slash', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(point_simpleslash);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(point_simpleslash);
    });
    it('can write a SLD PointSymbolizer with wellKnownName using a font glyph (starting with ttf://)', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(point_fontglyph);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(point_fontglyph);
    });
    it('can write a SLD LineSymbolizer', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(line_simpleline);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(line_simpleline);
    });
    it('can write a SLD with an ElseFilter', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(else_filter);
      expect(sldString).toBeDefined();
      expect(sldString).toContain('<ElseFilter');
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(else_filter);
    });
    it('writes only the ElseFilter if an else rule also has a filter', async () => {
      const style: Style = {
        name: 'else rule with filter',
        rules: [{
          name: 'else',
          elseRule: true,
          filter: ['==', 'foo', 'bar'],
          symbolizers: [{
            kind: 'Line',
            color: '#000000'
          }]
        }]
      };
      const { output: sldString } = await styleParser.writeStyle(style);
      expect(sldString).toContain('<ElseFilter');
      expect(sldString).not.toContain('<Filter');
    });
    it('can write a SLD LineSymbolizer with PerpendicularOffset', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(line_perpendicularOffset);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(line_perpendicularOffset);
    });
    it('can write a SLD with zero values (Rotation, Size, Halo, PerpendicularOffset, MinScaleDenominator)',
      async () => {
        const {
          output: sldString,
          errors
        } = await styleParser.writeStyle(zero_values);
        expect(sldString).toBeDefined();
        expect(errors).toBeUndefined();
        // As string comparison between two XML-Strings is awkward and nonsens
        // we read it again and compare the json input with the parser output
        const { output: readStyle } = await styleParser.readStyle(sldString!);
        expect(readStyle).toEqual(zero_values);
      });
    it('keeps GeoStylerFunction expressions on numeric properties when writing', async () => {
      const sqrtOfProperty = (propertyName: string): GeoStylerNumberFunction => ({
        name: 'sqrt',
        args: [{
          name: 'property',
          args: [propertyName]
        }]
      });
      const style: Style = {
        name: 'expressions',
        rules: [{
          name: 'mark',
          symbolizers: [{
            kind: 'Mark',
            wellKnownName: 'circle',
            strokeWidth: sqrtOfProperty('width')
          }]
        }, {
          name: 'text',
          symbolizers: [{
            kind: 'Text',
            label: '{{name}}',
            haloWidth: sqrtOfProperty('halo')
          }]
        }, {
          name: 'line',
          symbolizers: [{
            kind: 'Line',
            color: '#000000',
            perpendicularOffset: sqrtOfProperty('offset')
          }]
        }]
      };
      const {
        output: sldString,
        errors
      } = await styleParser.writeStyle(style);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      const [markRule, textRule, lineRule] = readStyle!.rules;
      expect((markRule.symbolizers[0] as MarkSymbolizer).strokeWidth).toEqual(sqrtOfProperty('width'));
      expect((textRule.symbolizers[0] as TextSymbolizer).haloWidth).toEqual(sqrtOfProperty('halo'));
      expect((lineRule.symbolizers[0] as LineSymbolizer).perpendicularOffset).toEqual(sqrtOfProperty('offset'));
    });
    it('can write a SLD LineSymbolizer with GraphicStroke', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(line_graphicStroke);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(line_graphicStroke);
    });
    it('can write a SLD LineSymbolizer with GraphicStroke and ExternalGraphic', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(line_graphicStroke_externalGraphic);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(line_graphicStroke_externalGraphic);
    });
    it('can write a SLD LineSymbolizer with GraphicFill', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(line_graphicFill);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(line_graphicFill);
    });
    it('can write a SLD LineSymbolizer with GraphicFill and ExternalGraphic', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(line_graphicFill_externalGraphic);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(line_graphicFill_externalGraphic);
    });
    it('can write a SLD PolygonSymbolizer', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(polygon_transparentpolygon);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(polygon_transparentpolygon);
    });
    it('can write a SLD PolygonSymbolizer with GraphicFill', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(polygon_graphicFill);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(polygon_graphicFill);

      const sld = fs.readFileSync('./data/slds/1.0/polygon_graphicFill.sld', 'utf8');
      const xmlParser = new XMLParser({ preserveOrder: true });
      expect(xmlParser.parse(sld)).toEqual(xmlParser.parse(sldString!));
    });
    it('can write a SLD PolygonSymbolizer with GraphicFill and ExternalGraphic', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(polygon_graphicFill_externalGraphic);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(polygon_graphicFill_externalGraphic);
    });
    it('can write a geometry of a Symbolizer', async () => {
      const {
        output: sldString,
        errors
      } = await styleParser.writeStyle(point_geometry);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(point_geometry);
      // Additional check that the arithmetic sld operator is not a "<Function name="add">" but a SLD "<ogc:Add>".
      expect(sldString).toContain('</ogc:Add>');
    });
    it('can write a SLD TextSymbolizer', async () => {
      const {
        output: sldString,
        errors
      } = await styleParser.writeStyle(point_styledlabel);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(point_styledlabel);
    });
    it('can write a simple SLD RasterSymbolizer', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(raster_simpleraster);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(raster_simpleraster);
    });
    it('can write a complex SLD RasterSymbolizer', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(raster_complexraster);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(raster_complexraster);
    });
    it('can write a SLD RasterSymbolizer with colorMap type intervals', async () => {
      const { output: sldString } = await styleParser.writeStyle(raster_without_opacity);
      expect(sldString).toBeDefined();
      expect(sldString).toContain('<ColorMap type="intervals">');
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      const colorMap = (readStyle?.rules[0].symbolizers[0] as RasterSymbolizer).colorMap;
      expect(colorMap?.type).toEqual('intervals');
    });
    it('keeps the ColorMap type and extended attributes when writing', async () => {
      const style: Style = {
        name: 'Raster Style',
        rules: [{
          name: 'Values Rule',
          symbolizers: [{
            kind: 'Raster',
            colorMap: {
              type: 'values',
              extended: true,
              colorMapEntries: [
                { color: '#000000', quantity: 1 },
                { color: '#ffffff', quantity: 2 }
              ]
            }
          }]
        }]
      };
      const { output: sldString } = await styleParser.writeStyle(style);
      expect(sldString).toContain('<ColorMap type="values" extended="true">');
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      const colorMap = (readStyle?.rules[0].symbolizers[0] as RasterSymbolizer).colorMap;
      expect(colorMap?.type).toEqual('values');
      expect(colorMap?.extended).toEqual(true);
    });
    it('can write a SLD style with a filter', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(point_simplepoint_filter);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(point_simplepoint_filter);
    });
    // TODO: Check if this is possible with fast-xml-parser
    it('can write a SLD style with a filter and force cast of numeric fields', async () => {
      // force fields beeing casted to numeric data type
      styleParser.numericFilterFields = ['POPULATION', 'TEST1', 'TEST2'];
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(point_simplepoint_filter_forceNumerics);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(point_simplepoint_filter_forceNumerics);
    });
    it('can write a SLD style with a filter and force cast of numeric fields (forceCasting)', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(point_simplepoint_filter_forceNumerics);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(point_simplepoint_filter_forceNumerics);
    });
    it('can write a SLD style with a filter and force cast of boolean fields', async () => {
      // force fields beeing casted to boolean data type
      styleParser.boolFilterFields = ['TEST', 'TEST2'];
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(point_simplepoint_filter_forceBools);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(point_simplepoint_filter_forceBools);
    });
    it('can write a SLD style with a filter and force cast of boolean fields (forceCasting)', async () => {
      // force fields beeing casted to boolean data type
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(point_simplepoint_filter_forceBools);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(point_simplepoint_filter_forceBools);
    });
    it('can write a SLD style with nested logical filters', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(point_simplepoint_nestedLogicalFilters);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(point_simplepoint_nestedLogicalFilters);
    });

    it('can write a SLD with nested property-to-property comparison filters', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(functionFilterPropertyToProperty);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(functionFilterPropertyToProperty);
    });

    it('can write a SLD with OGC arithmetic functions in a filter', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(functionFilterOgcArithmetic);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(functionFilterOgcArithmetic);
      // Additional check that the arithmetic sld operator is not a "<Function name="mul">" but a SLD "<ogc:Mul>".
      expect(sldString).toContain('</ogc:Mul>');
      expect(sldString).toContain('</ogc:Div>');
    });

    // it('can write a SLD style with functionfilters', async () => {
    //   const {
    //     output: sldString,
    //     errors,
    //     warnings,
    //     unsupportedProperties
    //   } = await styleParser.writeStyle(point_simplepoint_functionfilter);
    //   expect(sldString).toBeDefined();
    //   expect(errors).toBeUndefined();
    //   expect(warnings).toBeUndefined();
    //   expect(unsupportedProperties).toBeUndefined();
    //   // As string comparison between two XML-Strings is awkward and nonsens
    //   // we read it again and compare the json input with the parser output
    //   const { output: readStyle} = await styleParser.readStyle(sldString!);
    //   expect(readStyle).toEqual(point_simplepoint_functionfilter);
    // });
    it('can write a SLD style with multiple symbolizers in one Rule', async () => {
      const {
        output: sldString,
        errors
      } = await styleParser.writeStyle(multi_simplelineLabel);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(multi_simplelineLabel);
    });
    it('can write a SLD style with a styled label containing open curly braces as static text', async () => {
      const {
        output: sldString,
        errors
      } = await styleParser.writeStyle(point_styledLabel_literalOpenCurlyBraces);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(point_styledLabel_literalOpenCurlyBraces);
    });
    it('can write a SLD style with a styled label containing placeholders and static text', async () => {
      const {
        output: sldString,
        errors
      } = await styleParser.writeStyle(point_styledLabel_literalPlaceholder);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(point_styledLabel_literalPlaceholder);
    });
    it('can write a SLD with a function label with rounded value', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(functionLabelRound);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle?.rules[0].symbolizers).toEqual(functionLabelRound.rules[0].symbolizers);
    });

    it('can write a SLD with a simple function', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(function_markSymbolizer);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(function_markSymbolizer);
    });

    it('can write a SLD with a function filter using property', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(function_filter);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(function_filter);
    });

    it('can write a SLD with a nested function', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(function_nested);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(function_nested);
    });

    it('can write a SLD with geometries', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(geometry);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(geometry);
    });

    it('creates the correct order in a text symbolizer', async () => {
      const styleParserOrder = new SldStyleParser({
        builderOptions: {
          format: true
        }
      });
      const { output: sldString } = await styleParserOrder.writeStyle(point_styledLabel_elementOrder);
      expect(sldString).toBeDefined();
      const sld = fs.readFileSync('./data/slds/1.0/point_styledLabel_elementOrder.sld', 'utf8');
      expect(sldString).toEqual(sld.trim());
    });
    it('adds unsupportedProperties to the write output', async () => {
      const styleParserOrder = new SldStyleParser({
        builderOptions: {
          format: true
        }
      });
      const {
        output: sldString,
        unsupportedProperties,
        warnings
      } = await styleParserOrder.writeStyle(unsupported_properties);
      expect(sldString).toBeDefined();
      const unsupportedGot = {
        Symbolizer: {
          FillSymbolizer: {
            opacity: {
              info: 'General opacity is not supported. Use fillOpacity and strokeOpacity instead.',
              support: 'none'
            }
          }
        }
      };
      const warningsGot = ['Your style contains unsupportedProperties!'];
      expect(unsupportedProperties).toEqual(unsupportedGot);
      expect(warnings).toEqual(warningsGot);
      const sld = fs.readFileSync('./data/slds/1.0/unsupported_properties.sld', 'utf8');
      expect(sldString).toEqual(sld.trimEnd());
    });

    describe('#geoStylerStyleToSldObject', () => {
      it('is defined', () => {
        expect(styleParser.geoStylerStyleToSldObject).toBeDefined();
      });
    });

    describe('#getSldRulesFromRules', () => {
      it('is defined', () => {
        expect(styleParser.getSldRulesFromRules).toBeDefined();
      });
    });

    describe('#getSldSymbolizersFromSymbolizers', () => {
      it('is defined', () => {
        expect(styleParser.getSldSymbolizersFromSymbolizers).toBeDefined();
      });
    });

    describe('#getSldTextSymbolizerFromTextSymbolizer', () => {
      it('is defined', () => {
        expect(styleParser.getSldTextSymbolizerFromTextSymbolizer).toBeDefined();
      });
    });

    describe('#getSldPolygonSymbolizerFromFillSymbolizer', () => {
      it('is defined', () => {
        expect(styleParser.getSldPolygonSymbolizerFromFillSymbolizer).toBeDefined();
      });
    });

    describe('#getSldLineSymbolizerFromLineSymbolizer', () => {
      it('is defined', () => {
        expect(styleParser.getSldLineSymbolizerFromLineSymbolizer).toBeDefined();
      });
    });

    describe('#getSldPointSymbolizerFromMarkSymbolizer', () => {
      it('is defined', () => {
        expect(styleParser.getSldPointSymbolizerFromMarkSymbolizer).toBeDefined();
      });
    });

    describe('#getSldRasterSymbolizerFromRasterSymbolizer', () => {
      it('is defined', () => {
        expect(styleParser.getSldRasterSymbolizerFromRasterSymbolizer).toBeDefined();
      });
    });

    describe('#getSldComparisonFilterFromComparisonFilte', () => {
      it('is defined', () => {
        expect(styleParser.getSldComparisonFilterFromComparisonFilter).toBeDefined();
      });
    });

    describe('#getSldFilterFromFilter', () => {
      it('is defined', () => {
        expect(styleParser.getSldFilterFromFilter).toBeDefined();
      });
    });

    describe('#getSldLabelFromTextSymbolizer', () => {
      it('is defined', () => {
        expect(styleParser.getSldLabelFromTextSymbolizer).toBeDefined();
      });
    });
  });
});
