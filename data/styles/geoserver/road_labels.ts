import { Style } from 'geostyler-style';

const style: Style = {
  name: 'road_labels',
  rules: [
    {
      name: 'Road number shield',
      symbolizers: [
        {
          kind: 'Text',
          label: '{{number}}',
          color: '#FFFFFF',
          font: [
            'SansSerif'
          ],
          fontWeight: 'bold',
          size: 11,
          placement: 'line',
          graphic: {
            kind: 'Mark',
            wellKnownName: 'square',
            color: '#1B5E20',
            strokeColor: '#FFFFFF',
            strokeWidth: 1,
            radius: 8
          },
          priority: 2000,
          allowOverlap: false,
          repeat: 400,
          group: true,
          labelAllGroup: false,
          maxDisplacement: 40,
          spaceAround: 6,
          partials: false,
          graphicResize: 'stretch',
          graphicMargin: [2, 4, 2, 4]
        }
      ]
    },
    {
      name: 'Road name along the line',
      symbolizers: [
        {
          kind: 'Text',
          label: '{{name}}',
          color: '#333333',
          haloWidth: 1.5,
          haloColor: '#FFFFFF',
          font: [
            'SansSerif'
          ],
          size: 10,
          placement: 'line',
          priority: {
            name: 'property',
            args: ['traffic']
          },
          allowOverlap: true,
          maxAngle: 25,
          keepUpright: false,
          followLine: true
        }
      ]
    },
    {
      name: 'Area label',
      symbolizers: [
        {
          kind: 'Text',
          label: '{{area_name}}',
          color: '#000000',
          goodnessOfFit: 0.3
        }
      ]
    }
  ]
};

export default style;
