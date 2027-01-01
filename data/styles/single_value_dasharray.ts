import { Style } from 'geostyler-style';

const singleValueDasharray: Style = {
  name: 'Single Value Dasharray',
  rules: [
    {
      name: '',
      symbolizers: [
        {
          kind: 'Line',
          color: '#000000',
          dasharray: [8]
        },
        {
          kind: 'Fill',
          outlineColor: '#000000',
          outlineDasharray: [5]
        },
        {
          kind: 'Mark',
          wellKnownName: 'circle',
          strokeColor: '#000000',
          strokeDasharray: [2.5]
        }
      ]
    }
  ]
};

export default singleValueDasharray;
