import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { DimensionValue, ViewStyle } from 'react-native';

type GradientBackgroundProps = {
    flex?: boolean;
    colors?: any[];
    start?: { x: number; y: number };
    end?: { x: number; y: number };
    style?: ViewStyle;
    children?: React.ReactNode;
    width?: DimensionValue,
    height?: DimensionValue
    padding?: DimensionValue
    rounded?: number,
    topRounded?: number
    bottomRounded?: number
    locations?: any
};

const GradientBackground: React.FC<GradientBackgroundProps> = ({ locations, topRounded, bottomRounded, colors, start = { x: 0, y: 0 }, end = { x: 1, y: 1 }, style, children, flex, width, height, padding, rounded }) => (
    <LinearGradient
        colors={colors as any}
        start={start}
        end={end}
        locations={locations}
        style={[
            {
                flex: flex ? 1 : 0,
                width: width ? width : "auto",
                height: height ? height : "auto",
                padding: padding,
                borderRadius: rounded,
                borderTopLeftRadius: topRounded,
                borderTopRightRadius: topRounded,
                borderBottomLeftRadius: bottomRounded,
                borderBottomRightRadius: bottomRounded,
            }, style]}>
        {children}
    </LinearGradient>
);


export default GradientBackground;