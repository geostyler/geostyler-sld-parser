/* eslint camelcase: 0 */
import fs from 'fs';
import SldStyleParser, { sldEnvGeoServer } from './SldStyleParser';
import { beforeEach, describe, expect, it } from 'vitest';

import burg from '../data/styles/geoserver/burg';
import capitals from '../data/styles/geoserver/capitals';
import default_generic from '../data/styles/geoserver/default_generic';
import default_label from '../data/styles/geoserver/default_label';
import default_line from '../data/styles/geoserver/default_line';
import default_line2 from '../data/styles/geoserver/default_line2';
import default_point from '../data/styles/geoserver/default_point';
import default_polygon from '../data/styles/geoserver/default_polygon';
import dem from '../data/styles/geoserver/dem';
import giant_polygon from '../data/styles/geoserver/giant_polygon';
import grass_poly from '../data/styles/geoserver/grass_poly';
import green from '../data/styles/geoserver/green';
import Lakes from '../data/styles/geoserver/Lakes';
import NamedPlaces from '../data/styles/geoserver/NamedPlaces';
import poi from '../data/styles/geoserver/poi';
import poly_landmarks from '../data/styles/geoserver/poly_landmarks';
import pophatch from '../data/styles/geoserver/pophatch';
import popshade from '../data/styles/geoserver/popshade';
import rain from '../data/styles/geoserver/rain';
import raster from '../data/styles/geoserver/raster';
import restricted from '../data/styles/geoserver/restricted';
import simple_streams from '../data/styles/geoserver/simple_streams';
import simpleRoads from '../data/styles/geoserver/simpleRoads';
import tiger_roads from '../data/styles/geoserver/tiger_roads';
import pattern_polygon from '../data/styles/geoserver/pattern_polygon';
import road_labels from '../data/styles/geoserver/road_labels';
import { GeoStylerNumberFunction, Style, TextSymbolizer } from 'geostyler-style';

it('SldStyleParser is defined', () => {
  expect(SldStyleParser).toBeDefined();
});

describe('SldStyleParser implements StyleParser', () => {
  let styleParser: SldStyleParser;

  beforeEach(() => {
    styleParser = new SldStyleParser({ sldEnvironment: sldEnvGeoServer });
  });

  describe('#readStyle', () => {
    it('can read the geoserver burg.sld', async () => {
      const sld = fs.readFileSync('./data/slds/geoserver/burg.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(burg);
    });
    it('can read the geoserver captials.sld', async () => {
      const sld = fs.readFileSync('./data/slds/geoserver/capitals.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(capitals);
    });
    it('can read the geoserver default_generic.sld', async () => {
      const sld = fs.readFileSync('./data/slds/geoserver/default_generic.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(default_generic);
    });
    it('can read the geoserver default_label.sld', async () => {
      const sld = fs.readFileSync('./data/slds/geoserver/default_label.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(default_label);
    });
    it('can read the geoserver default_line.sld', async () => {
      const sld = fs.readFileSync('./data/slds/geoserver/default_line.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(default_line);
    });
    it('can read the geoserver default_line2.sld', async () => {
      const sld = fs.readFileSync('./data/slds/geoserver/default_line2.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(default_line2);
    });
    it('can read the geoserver default_point.sld', async () => {
      const sld = fs.readFileSync('./data/slds/geoserver/default_point.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(default_point);
    });
    it('can read the geoserver default_polygon.sld', async () => {
      const sld = fs.readFileSync('./data/slds/geoserver/default_polygon.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(default_polygon);
    });
    it('can read the geoserver dem.sld', async () => {
      const sld = fs.readFileSync('./data/slds/geoserver/dem.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(dem);
    });
    it('can read the geoserver giant_polygon.sld', async () => {
      const sld = fs.readFileSync('./data/slds/geoserver/giant_polygon.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(giant_polygon);
    });
    it('can read the geoserver grass_poly.sld', async () => {
      const sld = fs.readFileSync('./data/slds/geoserver/grass_poly.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(grass_poly);
    });
    it('can read the geoserver green.sld', async () => {
      const sld = fs.readFileSync('./data/slds/geoserver/green.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(green);
    });
    it('can read the geoserver Lakes.sld', async () => {
      const sld = fs.readFileSync('./data/slds/geoserver/Lakes.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(Lakes);
    });
    it('can read the geoserver NamedPlaces.sld', async () => {
      const sld = fs.readFileSync('./data/slds/geoserver/NamedPlaces.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(NamedPlaces);
    });
    it('can read the geoserver poi.sld', async () => {
      const sld = fs.readFileSync('./data/slds/geoserver/poi.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(poi);
    });
    it('can read the geoserver poly_landmarks.sld', async () => {
      const sld = fs.readFileSync('./data/slds/geoserver/poly_landmarks.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(poly_landmarks);
    });
    it('can read the geoserver pophatch.sld', async () => {
      const sld = fs.readFileSync('./data/slds/geoserver/pophatch.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(pophatch);
    });
    it('can read the geoserver popshade.sld', async () => {
      const sld = fs.readFileSync('./data/slds/geoserver/popshade.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(popshade);
    });
    it('can read the geoserver rain.sld', async () => {
      const sld = fs.readFileSync('./data/slds/geoserver/rain.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(rain);
    });
    it('can read the geoserver raster.sld', async () => {
      const sld = fs.readFileSync('./data/slds/geoserver/raster.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(raster);
    });
    it('can read the geoserver restricted.sld', async () => {
      const sld = fs.readFileSync('./data/slds/geoserver/restricted.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(restricted);
    });
    it('can read the geoserver simple_streams.sld', async () => {
      const sld = fs.readFileSync('./data/slds/geoserver/simple_streams.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(simple_streams);
    });
    it('can read the geoserver simpleRoads.sld', async () => {
      const sld = fs.readFileSync('./data/slds/geoserver/simpleRoads.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(simpleRoads);
    });
    it('can read the geoserver tiger_roads.sld', async () => {
      const sld = fs.readFileSync('./data/slds/geoserver/tiger_roads.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(tiger_roads);
    });
    it('can read the geoserver pattern_polygon.sld', async () => {
      const sld = fs.readFileSync('./data/slds/geoserver/pattern_polygon.sld', 'utf8');
      const { output: geoStylerStyle } = await styleParser.readStyle(sld);
      expect(geoStylerStyle).toBeDefined();
      expect(geoStylerStyle).toEqual(pattern_polygon);
    });
  });

  describe('#writeStyle', () => {
    it('is defined', () => {
      expect(styleParser.writeStyle).toBeDefined();
    });

    it('can write the geoserver burg.sld', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(burg);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toHaveLength(1);
      expect(unsupportedProperties).toBeDefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(burg);
    });
    it('can write the geoserver capitals.sld', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(capitals);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(capitals);
    });
    // The SLD makes use of functions that are not supported by the geostyler-style
    // e.g: isCoverage, geometry
    //
    // it('can write the geoserver default_generic.sld', async () => {
    //   const {
    //     output: sldString,
    //     errors,
    //     warnings,
    //     unsupportedProperties
    //   } = await styleParser.writeStyle(default_generic);
    //   expect(sldString).toBeDefined();
    //   expect(errors).toBeUndefined();
    //   expect(warnings).toBeUndefined();
    //   expect(unsupportedProperties).toBeUndefined();
    //   // As string comparison between two XML-Strings is awkward and nonsens
    //   // we read it again and compare the json input with the parser output
    //   const { output: readStyle} = await styleParser.readStyle(sldString!);
    //   expect(readStyle).toEqual(default_generic);
    // });
    it('can write the geoserver default_label.sld', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(default_label);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(default_label);
    });
    it('can write the geoserver default_line.sld', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(default_line);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(default_line);
    });
    it('can write the geoserver default_line2.sld', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(default_line2);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(default_line2);
    });
    it('can write the geoserver default_point.sld', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(default_point);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(default_point);
    });
    it('can write the geoserver default_polygon.sld', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(default_polygon);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(default_polygon);
    });
    it('can write the geoserver dem.sld', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(dem);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(dem);
    });
    it('can write the geoserver giant_polygon.sld', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(giant_polygon);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(giant_polygon);
    });
    it('can write the geoserver grass_poly.sld', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(grass_poly);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(grass_poly);
    });
    it('can write the geoserver green.sld', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(green);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(green);
    });
    it('can write the geoserver Lakes.sld', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(Lakes);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(Lakes);
    });
    it('can write the geoserver NamedPlaces.sld', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(NamedPlaces);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(NamedPlaces);
    });
    it('can write the geoserver poi.sld', async () => {
      const {
        output: sldString,
        errors
      } = await styleParser.writeStyle(poi);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(poi);
    });
    it('can write the geoserver poly_landmarks.sld', async () => {
      const {
        output: sldString,
        errors
      } = await styleParser.writeStyle(poly_landmarks);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(poly_landmarks);
    });
    it('can write the geoserver pophatch.sld', async () => {
      const {
        output: sldString,
        errors
      } = await styleParser.writeStyle(pophatch);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(pophatch);
    });
    it('can write the geoserver popshade.sld', async () => {
      const {
        output: sldString,
        errors
      } = await styleParser.writeStyle(popshade);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(popshade);
    });
    it('can write the geoserver rain.sld', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(rain);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(rain);
    });
    it('can write the geoserver raster.sld', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(raster);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(raster);
    });
    it('can write the geoserver restricted.sld', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(restricted);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(restricted);
    });
    it('can write the geoserver simple_streams.sld', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(simple_streams);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(simple_streams);
    });
    it('can write the geoserver simpleRoads.sld', async () => {
      const {
        output: sldString,
        errors,
        warnings,
        unsupportedProperties
      } = await styleParser.writeStyle(simpleRoads);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      expect(warnings).toBeUndefined();
      expect(unsupportedProperties).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(simpleRoads);
    });
    it('can write the geoserver tiger_roads.sld', async () => {
      const {
        output: sldString,
        errors
      } = await styleParser.writeStyle(tiger_roads);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(tiger_roads);
    });
    it('can write the geoserver pattern_polygon.sld', async () => {
      const {
        output: sldString,
        errors
      } = await styleParser.writeStyle(pattern_polygon);
      expect(sldString).toBeDefined();
      expect(errors).toBeUndefined();
      // As string comparison between two XML-Strings is awkward and nonsens
      // we read it again and compare the json input with the parser output
      const { output: readStyle } = await styleParser.readStyle(sldString!);
      expect(readStyle).toEqual(pattern_polygon);
    });
  });

});

/**
 * The VendorOptions of a SLD as sorted `name=value` strings.
 */
const vendorOptionsOf = (sld: string): string[] =>
  [...sld.matchAll(/<(?:se:)?VendorOption name="([^"]+)">([^<]*)<\/(?:se:)?VendorOption>/g)]
    .map(([, name, value]) => `${name}=${value}`)
    .sort();

/**
 * The Graphic (WellKnownName or image) and the Priority of every TextSymbolizer of a SLD.
 */
const labelExtensionsOf = (sld: string): string[] => {
  const compact = sld.replace(/>\s+</g, '><').replace(/<(\/?)se:/g, '<$1');
  return [...compact.matchAll(/<TextSymbolizer[^>]*>(.*?)<\/TextSymbolizer>/gs)].map(([, body]) => {
    const graphic = body.match(/<Graphic>.*?(?:<WellKnownName>([^<]*)<|xlink:href="([^"]*)")/s);
    const priority = body.match(/<Priority>(.*?)<\/Priority>/s)?.[1]
      .replace(/<ogc:Literal>([^<]*)<\/ogc:Literal>/g, '$1');
    return `graphic=${graphic?.[1] ?? graphic?.[2] ?? ''};priority=${priority ?? ''}`;
  });
};

const textSymbolizersOf = (style: Style): TextSymbolizer[] =>
  style.rules
    .flatMap(rule => rule.symbolizers)
    .filter((symbolizer): symbolizer is TextSymbolizer => symbolizer.kind === 'Text');

/**
 * A SLD 1.0 with one TextSymbolizer labeling `name`, completed with the given elements.
 */
const textSld = (elements: string): string => `<?xml version="1.0" encoding="UTF-8"?>
  <StyledLayerDescriptor version="1.0.0" xmlns="http://www.opengis.net/sld" xmlns:ogc="http://www.opengis.net/ogc">
    <NamedLayer><Name>labels</Name><UserStyle><Name>labels</Name><FeatureTypeStyle><Rule>
      <TextSymbolizer>
        <Label><ogc:PropertyName>name</ogc:PropertyName></Label>
        ${elements}
      </TextSymbolizer>
    </Rule></FeatureTypeStyle></UserStyle></NamedLayer>
  </StyledLayerDescriptor>`;

const textStyle = (properties: Partial<TextSymbolizer>): Style => ({
  name: 'labels',
  rules: [{ name: 'labels', symbolizers: [{ kind: 'Text', label: '{{name}}', ...properties }] }]
});

describe('GeoServer TextSymbolizer extensions', () => {
  const roadLabelsSld = fs.readFileSync('./data/slds/geoserver/road_labels.sld', 'utf8');

  it('reads the Graphic, the Priority and the label VendorOptions', async () => {
    const parser = new SldStyleParser({ sldEnvironment: sldEnvGeoServer });
    const { output: geoStylerStyle, errors } = await parser.readStyle(roadLabelsSld);
    expect(errors).toBeUndefined();
    expect(geoStylerStyle).toEqual(road_labels);
  });

  it.each(['1.0.0', '1.1.0'] as const)('writes them back without loss in SLD %s', async (sldVersion) => {
    const parser = new SldStyleParser({ sldEnvironment: sldEnvGeoServer, sldVersion });
    const { output: sldString, errors } = await parser.writeStyle(road_labels);
    expect(errors).toBeUndefined();

    const ns = sldVersion === '1.1.0' ? 'se:' : '';
    expect(sldString).toContain(
      `<${ns}Graphic><${ns}Mark><${ns}WellKnownName>square</${ns}WellKnownName>`
    );
    expect(sldString).toContain(`<${ns}Size>16</${ns}Size></${ns}Graphic>`);
    expect(sldString).toContain(`<${ns}Priority>2000</${ns}Priority>`);
    expect(sldString).toContain(`<${ns}Priority><ogc:PropertyName>traffic</ogc:PropertyName></${ns}Priority>`);
    expect(vendorOptionsOf(sldString!)).toEqual(vendorOptionsOf(roadLabelsSld));

    const { output: readStyle } = await parser.readStyle(sldString!);
    expect(readStyle).toEqual(road_labels);
  });

  it.each([
    ['road_labels', '1.0.0'],
    ['landmark_labels', '1.0.0'],
    ['poi_labels', '1.1.0']
  ] as const)('keeps the VendorOptions, Graphic and Priority of %s.sld (SLD %s)', async (fileName, sldVersion) => {
    const parser = new SldStyleParser({ sldEnvironment: sldEnvGeoServer, sldVersion });
    const sld = fs.readFileSync(`./data/slds/geoserver/${fileName}.sld`, 'utf8');
    expect(vendorOptionsOf(sld)).not.toHaveLength(0);
    expect(labelExtensionsOf(sld).some(extensions => !extensions.endsWith('priority='))).toBe(true);
    const { output: geoStylerStyle, errors } = await parser.readStyle(sld);
    expect(errors).toBeUndefined();

    const { output: sldString } = await parser.writeStyle(geoStylerStyle!);
    expect(vendorOptionsOf(sldString!)).toEqual(vendorOptionsOf(sld));
    expect(labelExtensionsOf(sldString!)).toEqual(labelExtensionsOf(sld));

    const { output: readStyle } = await parser.readStyle(sldString!);
    expect(readStyle).toEqual(geoStylerStyle);
  });

  it('maps the label VendorOptions to geostyler-style properties', async () => {
    const parser = new SldStyleParser({ sldEnvironment: sldEnvGeoServer });
    const sld = fs.readFileSync('./data/slds/geoserver/landmark_labels.sld', 'utf8');
    const { output: geoStylerStyle } = await parser.readStyle(sld);
    const [label] = textSymbolizersOf(geoStylerStyle!);
    expect(label).toMatchObject({
      wrap: 120,
      allowOverlap: false,
      priority: { name: 'property', args: ['rank'] },
      spaceAround: 5,
      maxDisplacement: 50,
      goodnessOfFit: 0.4,
      partials: false
    });
  });

  it('keeps the Graphic, the Priority and the VendorOptions of a SE 1.1 TextSymbolizer', async () => {
    const parser = new SldStyleParser({ sldEnvironment: sldEnvGeoServer });
    const sld = fs.readFileSync('./data/slds/geoserver/poi_labels.sld', 'utf8');
    const { output: geoStylerStyle, errors } = await parser.readStyle(sld);
    expect(errors).toBeUndefined();
    const [label] = textSymbolizersOf(geoStylerStyle!);
    expect(label).toMatchObject({
      wrap: 100,
      priority: 500,
      maxDisplacement: 20,
      graphicResize: 'stretch',
      graphicMargin: [2, 2, 2, 2]
    });
    expect(label.graphic).toMatchObject({ kind: 'Mark', wellKnownName: 'square', radius: 7 });
    expect(geoStylerStyle!.rules[0].symbolizers[0]).toMatchObject({ kind: 'Fill', outlineDasharray: [0] });
  });

  it('reads the GeoServer spelling of booleans and of graphic-resize', async () => {
    const parser = new SldStyleParser({ sldEnvironment: sldEnvGeoServer });
    const { output: geoStylerStyle } = await parser.readStyle(textSld(`
      <VendorOption name="group">yes</VendorOption>
      <VendorOption name="partials">no</VendorOption>
      <VendorOption name="graphic-resize">STRETCH</VendorOption>`));
    const [label] = textSymbolizersOf(geoStylerStyle!);
    expect(label).toMatchObject({ group: true, partials: false, graphicResize: 'stretch' });

    const { output: sldString } = await parser.writeStyle(geoStylerStyle!);
    expect(vendorOptionsOf(sldString!)).toEqual(['graphic-resize=stretch', 'group=true', 'partials=false']);
  });

  it('ignores VendorOptions without a geostyler-style property and values that are expressions', async () => {
    const parser = new SldStyleParser({ sldEnvironment: sldEnvGeoServer });
    const { output: geoStylerStyle, errors } = await parser.readStyle(textSld(`
      <VendorOption name="charSpacing">1</VendorOption>
      <VendorOption name="polygonAlign">mbr</VendorOption>
      <VendorOption name="autoWrap">\${if_then_else(greaterThan(area, 1000), 150, 80)}</VendorOption>
      <VendorOption name="graphic-margin">2 \${margin}</VendorOption>
      <VendorOption name="goodnessOfFit">0.3</VendorOption>`));
    expect(errors).toBeUndefined();
    const [label] = textSymbolizersOf(geoStylerStyle!);
    expect(label).toEqual({ kind: 'Text', label: '{{name}}', color: '#000000', goodnessOfFit: 0.3 });

    const { output: sldString } = await parser.writeStyle(geoStylerStyle!);
    expect(vendorOptionsOf(sldString!)).toEqual(['goodnessOfFit=0.3']);
  });

  it('writes an autoWrap of 0 and the shortest graphic-margin', async () => {
    const parser = new SldStyleParser({ sldEnvironment: sldEnvGeoServer });
    const { output: sldString } = await parser.writeStyle(textStyle({
      wrap: 0,
      graphicMargin: [2, 4, 2, 4]
    }));
    expect(vendorOptionsOf(sldString!)).toEqual(['autoWrap=0', 'graphic-margin=2 4']);
    const { output: readStyle } = await parser.readStyle(sldString!);
    expect(textSymbolizersOf(readStyle!)[0]).toMatchObject({ wrap: 0, graphicMargin: [2, 4, 2, 4] });
  });

  it('does not write a VendorOption from a function', async () => {
    const parser = new SldStyleParser({ sldEnvironment: sldEnvGeoServer });
    const traffic: GeoStylerNumberFunction = { name: 'property', args: ['traffic'] };
    const { output: sldString } = await parser.writeStyle(textStyle({
      maxDisplacement: traffic,
      graphicMargin: [2, traffic, 2, 4],
      spaceAround: 3
    }));
    expect(vendorOptionsOf(sldString!)).toEqual(['spaceAround=3']);
  });

  it('reads a polygon graphic-margin only when every part is a number', async () => {
    const parser = new SldStyleParser({ sldEnvironment: sldEnvGeoServer });
    const polygonSld = (margin: string) => `<?xml version="1.0" encoding="UTF-8"?>
      <StyledLayerDescriptor version="1.0.0" xmlns="http://www.opengis.net/sld">
        <NamedLayer><Name>pattern</Name><UserStyle><Name>pattern</Name><FeatureTypeStyle><Rule>
          <PolygonSymbolizer>
            <Fill><GraphicFill>
              <Graphic><Mark><WellKnownName>circle</WellKnownName></Mark></Graphic>
            </GraphicFill></Fill>
            <VendorOption name="graphic-margin">${margin}</VendorOption>
          </PolygonSymbolizer>
        </Rule></FeatureTypeStyle></UserStyle></NamedLayer>
      </StyledLayerDescriptor>`;
    const { output: single } = await parser.readStyle(polygonSld('2'));
    expect(single!.rules[0].symbolizers[0]).toMatchObject({ kind: 'Fill', graphicFillPadding: [2] });
    const { output: expression } = await parser.readStyle(polygonSld('2 \${margin}'));
    expect(expression!.rules[0].symbolizers[0]).not.toHaveProperty('graphicFillPadding');
  });

  it('reads and writes an ExternalGraphic shield and a calculated Priority', async () => {
    const parser = new SldStyleParser({ sldEnvironment: sldEnvGeoServer });
    const sld = `<?xml version="1.0" encoding="UTF-8"?>
      <StyledLayerDescriptor version="1.0.0" xmlns="http://www.opengis.net/sld"
        xmlns:ogc="http://www.opengis.net/ogc" xmlns:xlink="http://www.w3.org/1999/xlink">
        <NamedLayer><Name>shield</Name><UserStyle><Name>shield</Name><FeatureTypeStyle><Rule>
          <TextSymbolizer>
            <Label><ogc:PropertyName>ref</ogc:PropertyName></Label>
            <Graphic>
              <ExternalGraphic>
                <OnlineResource xlink:type="simple" xlink:href="http://example.com/shield.png"/>
                <Format>image/png</Format>
              </ExternalGraphic>
              <Size>20</Size>
            </Graphic>
            <Priority>
              <ogc:Mul>
                <ogc:Function name="strLength"><ogc:PropertyName>ref</ogc:PropertyName></ogc:Function>
                <ogc:Literal>10</ogc:Literal>
              </ogc:Mul>
            </Priority>
          </TextSymbolizer>
        </Rule></FeatureTypeStyle></UserStyle></NamedLayer>
      </StyledLayerDescriptor>`;
    const { output: geoStylerStyle, errors } = await parser.readStyle(sld);
    expect(errors).toBeUndefined();
    const [label] = textSymbolizersOf(geoStylerStyle!);
    expect(label.graphic).toMatchObject({ kind: 'Icon', image: 'http://example.com/shield.png', size: 20 });
    expect(label.priority).toEqual({
      name: 'mul',
      args: [{ name: 'strLength', args: [{ name: 'property', args: ['ref'] }] }, 10]
    });

    const { output: sldString } = await parser.writeStyle(geoStylerStyle!);
    const { output: readStyle } = await parser.readStyle(sldString!);
    expect(readStyle).toEqual(geoStylerStyle);
  });

  it('writes the uom of a TextSymbolizer with VendorOptions as an attribute', async () => {
    const parser = new SldStyleParser({ sldEnvironment: sldEnvGeoServer, sldVersion: '1.1.0' });
    const { output: sldString } = await parser.writeStyle({
      name: 'uom',
      rules: [{
        name: 'uom',
        symbolizers: [{ kind: 'Text', label: '{{name}}', size: 12, sizeUnit: 'm', wrap: 100 }]
      }]
    });
    expect(sldString).toContain('<se:TextSymbolizer uom="http://www.opengeospatial.org/se/units/metre">');
    expect(sldString).not.toContain('<uom>');
  });

  it('neither reads nor writes them without the GeoServer environment', async () => {
    const parser = new SldStyleParser();
    const { output: geoStylerStyle } = await parser.readStyle(roadLabelsSld);
    textSymbolizersOf(geoStylerStyle!).forEach(label => {
      expect(label.graphic).toBeUndefined();
      expect(label.priority).toBeUndefined();
      expect(label.allowOverlap).toBeUndefined();
      expect(label.group).toBeUndefined();
    });

    const { output: sldString } = await parser.writeStyle(road_labels);
    expect(sldString).not.toContain('VendorOption');
    expect(sldString).not.toContain('Priority');
    expect(sldString).not.toContain('Graphic');
  });
});
