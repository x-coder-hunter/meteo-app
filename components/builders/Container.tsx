import { ThemeProvider } from '@/utils/theme/themeContext';
import { useTheme } from '@/utils/theme/useTheme';
import React from 'react';
import { AnimatableNumericValue, ColorValue, DimensionValue, FlexAlignType, LayoutChangeEvent, MatrixTransform, MaximumOneOf, PerspectiveTransform, RotateTransform, RotateXTransform, RotateYTransform, RotateZTransform, ScaleTransform, ScaleXTransform, ScaleYTransform, SkewXTransform, SkewYTransform, StatusBar, TranslateXTransform, TranslateYTransform, View, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Container(props: COLUMN_TYPE) {
    const { colors, theme } = useTheme();

    const customStyle: ViewStyle = {
        display: "flex",
        flexDirection: props?.reverse ? "column-reverse" : "column",
        flex: 1,
        width: props?.width === "full" ? "100%" : (props?.size || props?.width),
        maxWidth: props?.maxWidth === "full" ? "100%" : (props?.size || props?.maxWidth),
        minWidth: props?.minWidth === "full" ? "100%" : (props?.size || props?.minWidth),
        height: props?.height === "full" ? "100%" : (props?.size || props?.height),
        maxHeight: props?.maxHeight === "full" ? "100%" : (props?.size || props?.maxHeight),
        minHeight: props?.minHeight === "full" ? "100%" : (props?.size || props?.minHeight),
        justifyContent: props?.alignVertical,
        alignItems: props?.alignHorizontal,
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
        <ThemeProvider>
            <View
                style={customStyle}
                ref={props?.reference}
                onLayout={props?.onLayout}
            >
                <SafeAreaView style={{ flex: 1 }}>
                    {props.children}
                </SafeAreaView>
                <StatusBar translucent backgroundColor={colors.background} barStyle={theme !== "dark" ? "dark-content" : "light-content"} />
            </View>
        </ThemeProvider>
    )
}

type COLUMN_TYPE = {
    lightColor?: string,
    darkColor?: string,
    reverse?: boolean,
    alignVertical?: "flex-start" | "flex-end" | "center" | "space-between" | "space-around" | "space-evenly"
    alignHorizontal?: FlexAlignType,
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
    top?: DimensionValue,
    bottom?: DimensionValue,
    left?: DimensionValue,
    right?: DimensionValue,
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
    theme?: boolean
    children?: React.ReactNode
    style?: ViewStyle
}

