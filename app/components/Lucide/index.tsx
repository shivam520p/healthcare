import React from 'react';
import * as LucideIcons from 'lucide-react-native';
import { SvgProps } from 'react-native-svg';
import { LucideProps } from '../../types';

const Lucide: React.FC<LucideProps> = ({ icon, size = 24, color = 'black', strokeWidth, style, ...rest }) => {
    const IconComponent = LucideIcons[icon] as React.FC<SvgProps>;
    if (!IconComponent) {
        console.warn(`Lucide: Icon "${icon}" not found in lucide-react-native.`);
        return null;
    }
    return (
        <IconComponent
            width={size}
            height={size}
            stroke={color}
            style={style}
            strokeWidth={strokeWidth}
            {...rest}
        />
    );
};

export default Lucide;
