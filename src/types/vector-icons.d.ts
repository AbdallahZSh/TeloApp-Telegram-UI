declare module 'react-native-vector-icons/Ionicons' {
  import { Component } from 'react';
  import { IconProps } from 'react-native-vector-icons/Icon';

  export interface IoniconsProps extends IconProps {
    name: string;
  }

  export default class Ionicons extends Component<IoniconsProps> {
    static glyphMap: Record<string, number>;
  }
}

declare module 'react-native-vector-icons/MaterialCommunityIcons' {
  import { Component } from 'react';
  import { IconProps } from 'react-native-vector-icons/Icon';

  export interface MaterialCommunityIconsProps extends IconProps {
    name: string;
  }

  export default class MaterialCommunityIcons extends Component<MaterialCommunityIconsProps> {
    static glyphMap: Record<string, number>;
  }
}