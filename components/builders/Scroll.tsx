import { useTheme } from '@/utils/theme/useTheme';
import React from 'react';
import { AnimatableNumericValue, Animated, ColorValue, DimensionValue, FlexAlignType, LayoutChangeEvent, MatrixTransform, MaximumOneOf, NativeScrollEvent, NativeSyntheticEvent, PerspectiveTransform, RefreshControlProps, RotateTransform, RotateXTransform, RotateYTransform, RotateZTransform, ScaleTransform, ScaleXTransform, ScaleYTransform, ScrollView, SkewXTransform, SkewYTransform, TranslateXTransform, TranslateYTransform, ViewStyle } from 'react-native';

function Scroll(props: SCROLL_TYPE) {
    const { colors } = useTheme();

    let customContentContainerStyle: ViewStyle = {
        flex: props?.flex ? 1 : 0,
        flexDirection: props?.axis === "row" ? "row" : "column",
        justifyContent: props?.axis === "row" ? props?.alignHorizontal as any : props?.alignVertical,
        alignItems: props?.axis === "row" ? props?.alignVertical as any : props?.alignHorizontal,
        width: props?.width,
        maxWidth: props?.maxWidth,
        minWidth: props?.minWidth,
        height: props?.height,
        maxHeight: props?.maxHeight,
        minHeight: props?.minHeight,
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
        backgroundColor: props?.backgroundColor || props?.theme ? colors?.background : "transparent",
        left: props?.left,
        right: props?.right,
        alignSelf: props?.alignSelf,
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
        props?.animated ?
            <Animated.ScrollView
                contentContainerStyle={customContentContainerStyle}
                ref={props?.reference}
                onLayout={props?.onLayout}
                keyboardShouldPersistTaps="handled"
                onScrollToTop={props?.onScrollToTop}
                onScrollAnimationEnd={props?.onScrollAnimationEnd}
                onMagicTap={props?.onMagicTap}
                bounces={props?.enable_scroll_bounce}
                horizontal={props?.scroll_direction === "row" ? true : false}
                refreshControl={props?.refreshControl}
                showsHorizontalScrollIndicator={props?.axis === "row" && props?.show_scrollbar}
                showsVerticalScrollIndicator={props?.axis === "column" && props?.show_scrollbar}
                onScroll={Animated.event(
                    [{ nativeEvent: { contentOffset: { y: props?.animated } } }],
                    { useNativeDriver: true },
                ) || props?.onScroll}
            >
                {props.children}
            </Animated.ScrollView>
            :
            <ScrollView
                contentContainerStyle={customContentContainerStyle}
                ref={props?.reference}
                onLayout={props?.onLayout}
                keyboardShouldPersistTaps="handled"
                onScroll={props?.onScroll}
                onScrollToTop={props?.onScrollToTop}
                onScrollAnimationEnd={props?.onScrollAnimationEnd}
                onMagicTap={props?.onMagicTap}
                bounces={props?.enable_scroll_bounce}
                horizontal={props?.scroll_direction === "row" ? true : false}
                refreshControl={props?.refreshControl}
                showsHorizontalScrollIndicator={props?.axis === "row" && props?.show_scrollbar}
                showsVerticalScrollIndicator={props?.axis === "column" && props?.show_scrollbar}
            >
                {props.children}
            </ScrollView>
    )
}
export default React.memo(Scroll)

type SCROLL_TYPE = {
    lightColor?: string,
    darkColor?: string,
    animated?: Animated.Value
    refreshControl?: React.ReactElement<RefreshControlProps, string | React.JSXElementConstructor<any>>
    scroll_direction?: "row" | "column",
    onScroll?: ((event: NativeSyntheticEvent<NativeScrollEvent>) => void)
    onScrollToTop?: ((event: NativeSyntheticEvent<NativeScrollEvent>) => void)
    onScrollAnimationEnd?: (() => void)
    onMagicTap?: (() => void)
    show_scrollbar?: boolean,
    enable_scroll_bounce?: boolean,
    axis?: "row" | "column",
    flex?: boolean,
    reverse?: boolean,
    alignVertical?: "flex-start" | "flex-end" | "center" | "space-between" | "space-around" | "space-evenly"
    alignHorizontal?: FlexAlignType,
    width?: DimensionValue,
    maxWidth?: DimensionValue,
    minWidth?: DimensionValue,
    height?: DimensionValue,
    maxHeight?: DimensionValue,
    minHeight?: DimensionValue,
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
    reference?: React.Ref<ScrollView>,
    onLayout?: ((event: LayoutChangeEvent) => void),
    theme?: boolean

    children?: React.ReactNode,
    style?: ViewStyle
}

