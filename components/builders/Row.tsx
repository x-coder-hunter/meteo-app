import { useTheme } from '@/utils/theme/useTheme';
import React from 'react';
import { AnimatableNumericValue, ColorValue, DimensionValue, FlexAlignType, LayoutChangeEvent, MatrixTransform, MaximumOneOf, PerspectiveTransform, RotateTransform, RotateXTransform, RotateYTransform, RotateZTransform, ScaleTransform, ScaleXTransform, ScaleYTransform, SkewXTransform, SkewYTransform, TranslateXTransform, TranslateYTransform, View, ViewStyle } from 'react-native';

export default function Row(props: ROW_TYPE) {
    const { colors } = useTheme();

    const customStyle: ViewStyle = {
        display: "flex",
        flexDirection: props?.reverse ? "row-reverse" : "row",
        flex: props?.flex ? 1 : 0,
        width: props?.width === "full" ? "100%" : (props?.size || props?.width),
        maxWidth: props?.maxWidth === "full" ? "100%" : (props?.size || props?.maxWidth),
        minWidth: props?.minWidth === "full" ? "100%" : (props?.size || props?.minWidth),
        height: props?.height === "full" ? "100%" : (props?.size || props?.height),
        maxHeight: props?.maxHeight === "full" ? "100%" : (props?.size || props?.maxHeight),
        minHeight: props?.minHeight === "full" ? "100%" : (props?.size || props?.minHeight),
        justifyContent: props?.alignHorizontal,
        alignItems: props?.alignVertical,
        gap: props?.gap,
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
        overflow: props?.overflow,
        position: props?.position,
        top: props?.top,
        bottom: props?.bottom,
        left: props?.left,
        right: props?.right,
        alignSelf: props?.alignSelf,
        backgroundColor: props?.backgroundColor || (props?.theme ? colors?.background : "transparent"),

        borderWidth: props?.borderWidth,
        borderColor: props?.borderColor,
        borderRadius: props?.rounded,

        opacity: props?.opacity,
        zIndex: props?.zIndex,

        shadowColor: props?.shadowColor,
        shadowOffset: props?.shadowOffset,
        shadowOpacity: props?.shadowOpacity,
        shadowRadius: props?.shadowRadius,
        elevation: props?.elevation,
        transform: props?.transform,
        backfaceVisibility: props?.backfaceVisibility,
        alignContent: props?.alignContent,
        borderStyle: props?.borderStyle,
        flexWrap: props?.flexWrap,
        flexBasis: props?.flexBasis,
        flexGrow: props?.flexGrow,
        flexShrink: props?.flexShrink,
        rowGap: props?.rowGap,
        aspectRatio: props?.aspectRatio,
        direction: props?.direction,
        borderCurve: props?.borderCurve,
        ...props?.style
    }

    return (
        <View
            style={customStyle}
            ref={props?.reference}
            onLayout={props?.onLayout}
        >
            {props.children}
        </View>
    )
}

type ROW_TYPE = {
    flex?: boolean,
    reverse?: boolean,
    alignHorizontal?: "flex-start" | "flex-end" | "center" | "space-between" | "space-around" | "space-evenly"
    alignVertical?: FlexAlignType,
    size?: DimensionValue,
    width?: DimensionValue | "full",
    maxWidth?: DimensionValue | "full",
    minWidth?: DimensionValue | "full",
    height?: DimensionValue | "full",
    maxHeight?: DimensionValue | "full",
    minHeight?: DimensionValue | "full",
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
    alignSelf?: "auto" | FlexAlignType,
    gap?: string | number,
    backgroundColor?: ColorValue,
    borderWidth?: number,
    borderColor?: ColorValue,
    rounded?: string | AnimatableNumericValue,
    opacity?: AnimatableNumericValue,
    zIndex?: number,
    overflow?: "visible" | "hidden" | "scroll",
    position?: "absolute" | "relative" | "static",
    top?: DimensionValue,
    bottom?: DimensionValue,
    left?: DimensionValue,
    right?: DimensionValue,

    shadowColor?: ColorValue,
    shadowOffset?: { width: number; height: number; }
    shadowOpacity?: AnimatableNumericValue,
    shadowRadius?: number,
    elevation?: number,
    transform?: Readonly<MaximumOneOf<PerspectiveTransform & RotateTransform & RotateXTransform & RotateYTransform & RotateZTransform & ScaleTransform & ScaleXTransform & ScaleYTransform & TranslateXTransform & TranslateYTransform & SkewXTransform & SkewYTransform & MatrixTransform>[]> | string,
    backfaceVisibility?: "visible" | "hidden",
    alignContent?: "flex-start" | "flex-end" | "center" | "space-between" | "space-around" | "space-evenly" | "stretch",
    borderStyle?: "solid" | "dotted" | "dashed",
    flexWrap?: "wrap" | "nowrap" | "wrap-reverse",
    flexBasis?: number,
    flexGrow?: number,
    flexShrink?: number,
    rowGap?: number | string,
    aspectRatio?: string | number,
    direction?: "inherit" | "ltr" | "rtl",
    borderCurve?: "circular" | "continuous"
    reference?: React.Ref<View>,
    onLayout?: ((event: LayoutChangeEvent) => void),
    children?: React.ReactNode,
    style?: ViewStyle,
    lightColor?: string;
    darkColor?: string;
    theme?: boolean
}

