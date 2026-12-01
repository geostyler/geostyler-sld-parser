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
          vendorOptions: {
            group: 'yes',
            labelAllGroup: 'false',
            maxDisplacement: '40',
            spaceAround: '6',
            partials: 'false',
            'graphic-resize': 'stretch',
            'graphic-margin': '2 4'
          }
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
          vendorOptions: {
            followLine: 'true',
            charSpacing: '1'
          }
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
          vendorOptions: {
            goodnessOfFit: '0.3',
            polygonAlign: 'mbr',
            autoWrap: '${if_then_else(greaterThan(area, 1000), 150, 80)}'
          }
        }
      ]
    }
  ]
};

export default style;
