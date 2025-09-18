import { fonts } from '@/assets/fonts';
import { useTheme } from '@/utils/theme/useTheme';
import React from 'react';
import {
    AnimatableNumericValue,
    ColorValue,
    DimensionValue,
    FlexAlignType,
    FontVariant,
    GestureResponderEvent,
    LayoutChangeEvent,
    NativeSyntheticEvent,
    Text,
    TextLayoutEventData,
    TextProps,
    TextStyle,
} from 'react-native';


export default function Texte(props: TEXTE_TYPE) {
    const { colors } = useTheme();

    const customStyle: TextStyle = {
        display: "flex",
        flexDirection: props?.reverse ? "row-reverse" : "row",
        flex: props?.flex ? 1 : 0,
        fontSize: props?.fontSize,
        fontFamily: props?.fontFamily || "Light" || "Roboto-Regular",
        fontVariant: props?.fontVariant,
        fontStyle: props?.fontStyle,
        padding: props?.padding,
        paddingLeft: props?.paddingLeft,
        paddingRight: props?.paddingRight,
        paddingTop: props?.paddingTop,
        paddingBottom: props?.paddingBottom,
        paddingHorizontal: props?.paddingHorizontal,
        paddingVertical: props?.paddingVertical,
        margin: props?.margin,
        marginLeft: props?.marginLeft,
        marginRight: props?.marginRight,
        marginTop: props?.marginTop,
        marginBottom: props?.marginBottom,
        marginHorizontal: props?.marginHorizontal,
        marginVertical: props?.marginVertical,
        width: props?.width,
        maxWidth: props?.maxWidth,
        minWidth: props?.minWidth,
        height: props?.height,
        maxHeight: props?.maxHeight,
        minHeight: props?.minHeight,
        overflow: props?.overflow,
        position: props?.position,
        top: props?.top,
        bottom: props?.bottom,
        left: props?.left,
        right: props?.right,
        opacity: props?.opacity,
        zIndex: props?.zIndex,
        color: props?.color || colors?.text,
        backgroundColor: props?.backgroundColor,
        textTransform: props?.textTransform,
        textAlign: props?.textAlign,
        textAlignVertical: props?.textAlignVertical,
        borderStyle: props?.borderStyle,
        letterSpacing: props?.letterSpacing,
        lineHeight: props?.lineHeight,
        textDecorationLine: props?.textDecorationLine,
        textDecorationColor: props?.textDecorationColor,
        textDecorationStyle: props?.textDecorationStyle,
        textShadowColor: props?.textShadowColor,
        textShadowOffset: props?.textShadowOffset,
        textShadowRadius: props?.textShadowRadius,
        borderWidth: props?.borderWidth,
        ...props?.style
    }


    return (
        <Text
            style={[customStyle,
                {

                }
            ]}
            numberOfLines={props?.numberOfLines}
            onPress={props?.onPress}
            onLongPress={props?.onLongPress}
            onPressIn={props?.onPressIn}
            onPressOut={props?.onPressOut}
            onMagicTap={props?.onMagicTap}
            onLayout={props?.onLayout}
            onTextLayout={props?.onTextLayout}
            ref={props?.reference}
        >
            {props?.children}
        </Text>
    )
}


export type ThemedTextProps = TextProps & {
    lightColor?: string;
    darkColor?: string;
    type?: 'default' | 'title' | 'defaultSemiBold' | 'subtitle' | 'link';
};

type TEXTE_TYPE = {
    lightColor?: string;
    darkColor?: string;
    type?: 'default' | 'title' | 'defaultSemiBold' | 'subtitle' | 'link';
    flex?: boolean,
    reverse?: boolean,
    alignHorizontal?: "flex-start" | "flex-end" | "center" | "space-between" | "space-around" | "space-evenly"
    alignVertical?: FlexAlignType,
    fontSize?: number,
    fontVariant?: FontVariant[],
    fontFamily?: fonts,
    padding?: DimensionValue,
    paddingLeft?: DimensionValue,
    paddingRight?: DimensionValue,
    paddingTop?: DimensionValue,
    paddingBottom?: DimensionValue,
    paddingHorizontal?: DimensionValue,
    paddingVertical?: DimensionValue,
    margin?: DimensionValue,
    marginLeft?: DimensionValue,
    marginRight?: DimensionValue,
    marginTop?: DimensionValue,
    marginBottom?: DimensionValue,
    marginHorizontal?: DimensionValue,
    marginVertical?: DimensionValue,
    textTransform?: "none" | "capitalize" | "uppercase" | "lowercase",
    width?: DimensionValue,
    maxWidth?: DimensionValue,
    minWidth?: DimensionValue,
    height?: DimensionValue,
    maxHeight?: DimensionValue,
    minHeight?: DimensionValue,
    opacity?: AnimatableNumericValue,
    zIndex?: number,
    overflow?: "visible" | "hidden" | "scroll",
    position?: "absolute" | "relative" | "static",
    top?: DimensionValue,
    bottom?: DimensionValue,
    left?: DimensionValue,
    right?: DimensionValue,
    color?: ColorValue,
    backgroundColor?: ColorValue,
    borderWidth?: number,
    borderColor?: ColorValue,
    borderStyle?: "solid" | "dotted" | "dashed",
    textAlign?: "auto" | "left" | "right" | "center" | "justify",
    textAlignVertical?: "auto" | "center" | "top" | "bottom",
    fontStyle?: "normal" | "italic",
    letterSpacing?: number,
    lineHeight?: number,
    textDecorationLine?: "none" | "underline" | "line-through" | "underline line-through",
    textDecorationColor?: ColorValue,
    textDecorationStyle?: "solid" | "dotted" | "dashed" | "double",
    textShadowColor?: ColorValue,
    textShadowOffset?: { width: number; height: number; }
    textShadowRadius?: number,
    numberOfLines?: number

    onPress?: ((event: GestureResponderEvent) => void),
    onLongPress?: ((event: GestureResponderEvent) => void),
    onPressIn?: ((event: GestureResponderEvent) => void),
    onPressOut?: ((event: GestureResponderEvent) => void),
    onMagicTap?: (() => void),
    onLayout?: ((event: LayoutChangeEvent) => void),
    onTextLayout?: ((event: NativeSyntheticEvent<TextLayoutEventData>) => void),
    reference?: React.Ref<Text>
    children?: React.ReactNode
    style?: TextStyle,

}