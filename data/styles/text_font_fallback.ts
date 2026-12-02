import { Style } from 'geostyler-style';

const textFontFallback: Style = {
  name: 'Font Fallback',
  rules: [{
    name: 'Road code',
    symbolizers: [{
      kind: 'Text',
      color: '#000000',
      label: '{{code}}',
      font: ['Noto Sans', 'DejaVu Sans', 'SansSerif'],
      size: 10,
      fontWeight: 'bold'
    }]
  }]
};

export default textFontFallback;
