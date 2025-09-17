/* tslint:disable */
/* eslint-disable */

import React, { FunctionComponent } from 'react';
import { ViewProps } from 'react-native';
import { GProps } from 'react-native-svg';
import IconFaxian from './IconFaxian';
import IconWode from './IconWode';
import IconShoucang from './IconShoucang';
import IconShouye2 from './IconShouye2';
export { default as IconFaxian } from './IconFaxian';
export { default as IconWode } from './IconWode';
export { default as IconShoucang } from './IconShoucang';
export { default as IconShouye2 } from './IconShouye2';

export type IconNames = 'icon-faxian' | 'icon-wode' | 'icon-shoucang' | 'icon-shouye2';

interface Props extends GProps, ViewProps {
  name: IconNames;
  size?: number;
  color?: string | string[];
}

let IconFont: FunctionComponent<Props> = ({ name, ...rest }) => {
  switch (name) {
    case 'icon-faxian':
      return <IconFaxian key="1" {...rest} />;
    case 'icon-wode':
      return <IconWode key="2" {...rest} />;
    case 'icon-shoucang':
      return <IconShoucang key="3" {...rest} />;
    case 'icon-shouye2':
      return <IconShouye2 key="4" {...rest} />;
  }

  return null;
};

IconFont = React.memo ? React.memo(IconFont) : IconFont;

export default IconFont;
