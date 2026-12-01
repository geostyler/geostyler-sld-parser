import {
  Expression,
  PropertyType,
  GeoStylerFunction,
  GeoStylerNumberFunction,
  isGeoStylerFunction,
  isGeoStylerNumberFunction, Fcustom,
  GraphicResizeType,
  TextSymbolizer
} from 'geostyler-style';
import { SldVersion, ARITHMETIC_OPERATORS, type ArithmeticType } from '../SldStyleParser';


/**
 * Cast to Number if it is not a GeoStylerFunction
 *
 * @param exp The GeoStylerExpression
 * @returns The value cast to a number or the GeoStylerNumberFunction
 */
export function numberExpression(exp: Expression<PropertyType>): GeoStylerNumberFunction | number {
  return isGeoStylerNumberFunction(exp) ? exp : Number(exp);
}

/**
 * This converts a GeoStylerFunction or a value (toString) into a fast-xml-parser representation.
 * @param value A GeoStylerFunction or a value that will ends as a text.
 * @returns a a fast-xml-parser representation of the given value.
 */
export function geoStylerFunctionOrTextToSld(value: any): any {
  return isGeoStylerFunction(value) ? geoStylerFunctionToSldFunction(value) : [{ '#text': value.toString() }];
}

/**
 * This converts a GeoStylerFunction into a fast-xml-parser representation
 * of a sld function.
 *
 * @param geostylerFunction A GeoStylerFunction
 * @returns
 */
export function geoStylerFunctionToSldFunction(geostylerFunction: GeoStylerFunction): any {
  const {
    name
  } = geostylerFunction;

  // TODO: Typing of functions without args should be refactored in geostyler-style
  if (name === 'pi' || name === 'random') {
    return [{
      'ogc:Function': [],
      ':@': {
        '@_name': name
      }
    }];
  }

  if (name === 'property') {
    return [{
      'ogc:PropertyName': [{
        '#text': geostylerFunction.args[0]
      }]
    }];
  }

  const sldFunctionArgs = geostylerFunction.args.map(arg => {
    if (isGeoStylerFunction(arg)) {
      const argAsFunction = geoStylerFunctionToSldFunction(arg);
      return Array.isArray(argAsFunction) ? argAsFunction[0] : argAsFunction;
    } else {
      return {
        'ogc:Literal': [{
          '#text': arg
        }]
      };
    }
  });

  if (ARITHMETIC_OPERATORS.includes(name.toLowerCase() as ArithmeticType)) {
    const operatorSldElement = 'ogc:' + name[0].toUpperCase() + name.slice(1).toLowerCase();
    return [{
      [operatorSldElement]: sldFunctionArgs
    }];
  }

  return [{
    'ogc:Function': sldFunctionArgs,
    ':@': {
      '@_name': name === 'custom' ? (geostylerFunction as Fcustom).fnName : name
    }
  }];
}

/**
 * This converts an expected number-like sldElement (text, literal, function a or operator resulting
 * in a number) into a geostyler number or number Expression.
 * @param sldElement an single objects as created by the fast-xml-parser
 * @returns The number, number Expression<number> or undefined.
 */
export function sldNumberOperatorOrFunctionOrTextToGeostyler(sldElement: any):
    number |
    GeoStylerNumberFunction |
    undefined
{
  if (!isNil(sldElement?.['#text'])) {
    return numberExpression(sldElement['#text']);
  }
  if (!isNil(sldElement?.Literal?.[0]?.['#text'])) {
    return sldElement?.Literal?.[0]?.['#text'];
  }
  if (sldElement?.[':@']?.['@_name']) {
    return sldFunctionToGeoStylerFunction([sldElement]) as GeoStylerNumberFunction;
  }
  const operator = Object.keys(sldElement)[0];
  const operatorName = operator.toLowerCase() as ArithmeticType;
  if (ARITHMETIC_OPERATORS.includes(operatorName)) {
    return {
      name: operatorName,
      args: sldElement[operator]?.map((sldEle: any) => sldNumberOperatorOrFunctionOrTextToGeostyler(sldEle)) ?? []
    };
  }
  return undefined;
}

/**
 * This converts the fast-xml-parser representation of a sld function into
 * a GeoStylerFunction.
 *
 * @param sldFunction An array of objects as created by the fast-xml-parser
 * @returns The GeoStylerFunction
 */
export function sldFunctionToGeoStylerFunction(sldFunction: any[]): GeoStylerFunction {
  const name = sldFunction?.[0]?.[':@']?.['@_name'];
  const args = sldFunction?.[0].Function.map((sldArg: any) => {
    if (sldArg.Function) {
      return sldFunctionToGeoStylerFunction([sldArg]);
    } else if (sldArg.PropertyName) {
      return {
        name: 'property',
        args: [sldArg?.PropertyName?.[0]?.['#text']]
      };
    } else {
      return sldArg?.Literal?.[0]?.['#text'];
    }
  });

  const geoStylerFunction: any = { name };
  if (!isGeoStylerFunction(geoStylerFunction)) {
    geoStylerFunction.fnName = name;
    geoStylerFunction.name = 'custom';
    geoStylerFunction.args = [];
  }
  if (args.length > 0) {
    geoStylerFunction.args = args;
  }
  return geoStylerFunction;
}

/**
 * Deconcatenate sld 1.1.0 Concatenate function to an array of not concatenated elements.
 * @param sldElement
 */
export function deconcatenateSldElements(sldElement: any): any[] {
  const result: any[] = [];
  const fn = sldElement.Function ?? sldElement['ogc:Function'];
  if (fn && sldElement[':@']['@_name'] === 'Concatenate') {
    return fn;
  }
  return [result];
}

/**
 * Get all child objects with a given tag name.
 *
 * @param elements An array of objects as created by the fast-xml-parser.
 * @param tagName The tagName to get.
 * @returns An array of objects as created by the fast-xml-parser.
 */
export function getChildren(elements: any[], tagName: string): any[] {
  return elements?.filter(obj => Object.keys(obj).includes(tagName));
}

/**
 * Get the value of a parameter from a specific objects in a list of sld elements.
 *
 * @param elements An array of objects as created by the fast-xml-parser.
 * @param paramKey The name of the parameter to find in the elements.
 * @param parameter The parameter name to get.
 * @returns The string value of the searched parameter.
 */
export function getTextValueInSldObject(elements: any[], parameter: string, paramKey: string): any {
  if (!elements) {
    return undefined;
  }
  const element = elements
    .filter(obj => Object.keys(obj)?.includes(paramKey))
    .find(obj => obj?.[':@']?.['@_name'] === parameter);

  // we expected a value but received an array so we check if we have a function
  if (element?.[paramKey]?.[0]?.Function) {
    return sldFunctionToGeoStylerFunction(element?.[paramKey]);
  }
  // … or a PropertyName
  if (element?.[paramKey]?.[0]?.PropertyName) {
    return {
      name: 'property',
      args: [element?.[paramKey]?.[0]?.PropertyName?.[0]?.['#text']]
    };
  }
  // … or a Literal
  if (element?.[paramKey]?.[0]?.Literal) {
    return element?.[paramKey]?.[0]?.Literal?.[0]?.['#text'];
  }

  return element?.[paramKey]?.[0]?.['#text'];
}

/**
 * Get the value of a Css-/SvgParameter.
 *
 * @param elements An array of objects as created by the fast-xml-parser.
 * @param parameter The parameter name to get.
 * @param sldVersion The sldVersion to distinguish if CssParameter or SvgParameter is used.
 * @returns The string value of the searched parameter.
 */
export function getParameterValue(elements: any[], parameter: string, sldVersion: SldVersion): any {
  const paramKey = sldVersion === '1.0.0' ? 'CssParameter' : 'SvgParameter';
  return getTextValueInSldObject(elements, parameter, paramKey);
}

/**
 * Get the value of a (GeoServer) VendorOption.
 *
 * @param elements An array of objects as created by the fast-xml-parser.
 * @param name The vendorOption name to get.
 * @returns The string value of the searched parameter.
 */
export function getVendorOptionValue(elements: any[], name: string): any {
  return getTextValueInSldObject(elements, name, 'VendorOption');
}

/**
 * Get all (GeoServer) VendorOptions of an element.
 *
 * The values are kept as text: fast-xml-parser turns `2 4` into text but `0.2` into a number.
 *
 * @param elements An array of objects as created by the fast-xml-parser.
 * @returns The VendorOption values by name.
 */
export function getVendorOptions(elements: any[]): Record<string, string> {
  const vendorOptions: Record<string, string> = {};
  (getChildren(elements, 'VendorOption') ?? []).forEach(element => {
    const name = getAttribute(element, 'name');
    if (!isNil(name)) {
      vendorOptions[name] = String(element.VendorOption?.[0]?.['#text'] ?? '');
    }
  });
  return vendorOptions;
}

/**
 * Convert the text value of a VendorOption to a number.
 *
 * @param value The text value.
 * @returns The number or undefined if the value is not numeric.
 */
export function vendorOptionToNumber(value: string): number | undefined {
  const numeric = Number(value);
  return value.trim() !== '' && Number.isFinite(numeric) ? numeric : undefined;
}

/**
 * Convert the text value of a VendorOption to a list of numbers separated by whitespace.
 *
 * @param value The text value.
 * @returns The numbers or undefined if any part is not numeric.
 */
export function vendorOptionToNumbers(value: string): number[] | undefined {
  const numbers = value.trim().split(/\s+/).map(vendorOptionToNumber);
  return numbers.every(isNumber) ? numbers as number[] : undefined;
}

/**
 * Convert the text value of a VendorOption to a boolean, the way GeoServer reads it.
 *
 * @param value The text value.
 * @returns The boolean or undefined if the value is none of true, false, yes or no.
 */
export function vendorOptionToBoolean(value: string): boolean | undefined {
  const text = value.trim().toLowerCase();
  if (text === 'true' || text === 'yes') {
    return true;
  }
  if (text === 'false' || text === 'no') {
    return false;
  }
  return undefined;
}

/**
 * Convert the text value of the graphic-resize VendorOption.
 *
 * @param value The text value.
 * @returns The GraphicResizeType or undefined if the value is not one.
 */
export function vendorOptionToGraphicResize(value: string): GraphicResizeType | undefined {
  const text = value.trim().toLowerCase();
  return ['none', 'proportional', 'stretch'].includes(text) ? text as GraphicResizeType : undefined;
}

/**
 * Convert the text value of the graphic-margin VendorOption, which has one to four values
 * like the CSS margin, to the top, right, bottom and left margins.
 *
 * @param value The text value.
 * @returns The four margins or undefined if the value is not one to four numbers.
 */
export function vendorOptionToMargin(value: string): TextSymbolizer['graphicMargin'] | undefined {
  const numbers = vendorOptionToNumbers(value);
  if (!numbers || numbers.length > 4) {
    return undefined;
  }
  const [top, right = top, bottom = top, left = right] = numbers;
  return [top, right, bottom, left];
}

/**
 * Write the top, right, bottom and left margins as the shortest graphic-margin VendorOption.
 *
 * @param margin The four margins.
 * @returns The text value or undefined if a margin is not a number.
 */
export function marginToVendorOption(margin: TextSymbolizer['graphicMargin']): string | undefined {
  if (!margin?.every(isNumber)) {
    return undefined;
  }
  const [top, right, bottom, left] = margin;
  if (left !== right) {
    return margin.join(' ');
  }
  if (bottom !== top) {
    return `${top} ${right} ${bottom}`;
  }
  return top === right ? `${top}` : `${top} ${right}`;
}

/**
 * Get the attribute value of an object.
 *
 * @param obj The object to check.
 * @param name The name of the attribute
 * @returns The value of the requested parameter (if available)
 */
export function getAttribute(obj: any, name: string): any | undefined {
  return obj?.[':@']?.[`@_${name}`];
}

/**
 * Determine if a fast-xml-parser object is a symbolizer representation.
 *
 * @param obj The object to check.
 * @returns Whether the passed object is a symbolizer representation or not.
 */
export function isSymbolizer(obj: any): boolean {
  return Object.keys(obj).some(key => key.endsWith('Symbolizer'));
}

/**
 * Generic get function which tries to get the nested value of the given object or array.
 * It contains some SLD specific handling and tries to be smart but keep the syntax easy.
 * It always takes the first child of an array if no index was specified in the path argument.
 * e.g.
 *   Get text value: get(sldSymbolizer, 'Graphic.Mark.WellKnownName.#text')
 *   Get an attribute value: get(sldSymbolizer, 'Graphic.ExternalGraphic.OnlineResource.@xlink:href')
 *   Get a Css-/SvgParameter value: get(sldSymbolizer, 'Graphic.Mark.Fill.$fill-opacity', '1.1.0')
 *   Use with an index: get(sldObject, 'StyledLayerDescriptor.NamedLayer[1].UserStyle.Title.#text')
 *
 * @param obj A part of the parser result of the fast-xml-parser.
 * @param path The path to get the value from.
 * @param sldVersion The SLD version to use.
 * @returns
 */
export function get(obj: any, path: string, sldVersion?: SldVersion): any | undefined {
  const parts = path.split(/\.(.*)/s);
  let key = parts[0];
  const rest = parts[1];
  let target = obj;
  let index = 0;
  // handle queries for attributes
  if (rest?.startsWith('@')) {
    target = getChildren(obj, key)[index];
    return getAttribute(target, rest.substring(1));
  }
  if (Array.isArray(obj)) {
    // we expected a value
    if (key === '#text') {
      // … so we check if we have a function
      if (target[0]?.Function) {
        return sldFunctionToGeoStylerFunction(target);
      }
      // … or a Literal
      if (target[0]?.Literal) {
        return target[0]?.Literal?.[0]?.['#text'];
      }
      // … or a PropertyName
      if (target[0]?.PropertyName) {
        return {
          name: 'property',
          args: [target[0].PropertyName[0]?.['#text']]
        };
      }
    }
    // handle queries for CssParameter/SvgParameter
    if (key.startsWith('$') && sldVersion) {
      return getParameterValue(target, key.substring(1), sldVersion);
    }
    // handle queries with specified indexes
    if (key.endsWith(']')) {
      index = Number(key.split('[')[1].split(']')[0]);
      key = key.split('[')[0];
    }
    target = getChildren(obj, key)[index];
  }
  if (!target) {
    return undefined;
  }
  if (rest) {
    return get(target[key], rest, sldVersion);
  }
  return target[key];
}

/**
 * Returns the keys of an object where the value is equal to the passed in
 * value.
 *
 * @param object The object to get the key from.
 * @param value The value to get the matching key from.
 * @return The matching keys.
 */
export function keysByValue(object: any, value: any): string[] {
  return Object.keys(object).filter(key => object[key] === value);
}

/** Split base64 string */
export interface Base64ImageObject {
  data: string;
  extension: string;
}

/**
 * Get the data and extension from a base64 string.
 * @returns The data and extension or undefined if the string is not a base64 string.
 */
export function getBase64Object(
  base64String: string,
): Base64ImageObject | undefined {
  const baseTokens = base64String.split(',');
  if (baseTokens.length !== 2 || !baseTokens[0].startsWith('data:image/') || !baseTokens[0].endsWith(';base64')) {
    return undefined;
  }
  const metaTokens = baseTokens[0].split(';');
  if (metaTokens.length !== 2) {
    return undefined;
  }
  const ext = metaTokens[0].split('/').pop();
  if (!ext) {
    return undefined;
  }
  return {
    data: baseTokens[1],
    extension: ext,
  };
}


/**
 * Native replacement for lodash-es.
 * https://github.com/you-dont-need/You-Dont-Need-Lodash-Underscore
 *
 * Use this for presence checks of properties where 0, '' or false are valid
 * values, instead of a truthy check (`if (value)`) or `Number.isFinite()`
 * (which drops GeoStylerFunction expressions).
 *
 * @param value The value to check.
 * @returns Whether the value is null or undefined.
 */
export function isNil(value: unknown): value is null | undefined {
  return value === undefined || value === null;
}

/**
 * Native replacement for lodash-es.
 * https://github.com/you-dont-need/You-Dont-Need-Lodash-Underscore
 *
 * @param value The value to check.
 * @returns Whether the value is a number or not.
 */
export function isNumber(value: unknown): value is number {
  return typeof value === 'number' && !isNaN(value);
}

/**
 * Native replacement for lodash-es.
 * https://github.com/you-dont-need/You-Dont-Need-Lodash-Underscore
 *
 * @param value The value to check.
 * @returns Whether the value is a string or not.
 */
export function isString(value: unknown): value is string {
  if (value != null && typeof value.valueOf() === 'string') {
    return true;
  }
  return false;
}

/**
 * Native replacement for lodash-es.
 * https://github.com/you-dont-need/You-Dont-Need-Lodash-Underscore
 *
 * @param target The target object.
 * @param source The source object.
 * @returns The merged object.
 */
export function merge<T extends Record<string, any>, S extends Record<string, any>>(target: T, source: S): T & S {
  for (const key in source as any) {
    if (source[key] instanceof Object) {
      Object.assign(source[key], merge(target[key] ?? {}, source[key]));
    }
  }
  Object.assign(target || {}, source);
  return target as T & S;
}
