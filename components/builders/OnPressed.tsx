import { useTheme } from '@/utils/theme/useTheme';
import React from 'react';
import {
    AnimatableNumericValue,
    ColorValue,
    DimensionValue,
    FlexAlignType,
    GestureResponderEvent,
    LayoutChangeEvent,
    MatrixTransform,
    MaximumOneOf,
    NativeSyntheticEvent,
    PerspectiveTransform,
    PressableAndroidRippleConfig,
    RotateTransform,
    RotateXTransform,
    RotateYTransform,
    RotateZTransform,
    ScaleTransform,
    ScaleXTransform,
    ScaleYTransform,
    SkewXTransform,
    SkewYTransform,
    TargetedEvent,
    TouchableOpacity,
    TranslateXTransform,
    TranslateYTransform,
    View,
    ViewStyle,
} from 'react-native';

function OnPressed(props: ROW_TYPE) {
    const { colors } = useTheme();

    const customStyle: ViewStyle = {
        display: "flex",
        flexDirection: props?.reverse ? "row-reverse" : "row",
        flex: props?.flex ? 1 : 0,
        width: props?.width,
        maxWidth: props?.maxWidth,
        minWidth: props?.minWidth,
        height: props?.height,
        maxHeight: props?.maxHeight,
        minHeight: props?.minHeight,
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
        <TouchableOpacity
            activeOpacity={props?.activeOpacity || 0.7}
            style={customStyle}
            ref={props?.reference}
            onPress={props?.onPress}
            onLongPress={props?.onLongPress}
            onPressIn={props?.onPressIn}
            onPressOut={props?.onPressOut}
            onMagicTap={props?.onMagicTap}
            onLayout={props?.onLayout}
            onBlur={props?.onBlur}
            onFocus={props?.onFocus}
            // and={props?.android_ripple as number}
            disabled={props?.disabled as boolean}
        >
            {props?.left_icon}
            {props.children}
            {props?.right_icon}
        </TouchableOpacity>
    )
}
export default React.memo(OnPressed)

type ROW_TYPE = {
    lightColor?: string,
    darkColor?: string,
    flex?: boolean,
    reverse?: boolean,
    alignHorizontal?: "flex-start" | "flex-end" | "center" | "space-between" | "space-around" | "space-evenly"
    alignVertical?: FlexAlignType,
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
    onPress?: ((event: GestureResponderEvent) => void),
    onLongPress?: ((event: GestureResponderEvent) => void),
    onPressIn?: ((event: GestureResponderEvent) => void),
    onPressOut?: ((event: GestureResponderEvent) => void),
    onMagicTap?: (() => void),
    onLayout?: ((event: LayoutChangeEvent) => void),
    onBlur?: ((event: NativeSyntheticEvent<TargetedEvent>) => void),
    onFocus?: ((event: NativeSyntheticEvent<TargetedEvent>) => void),
    reference?: React.Ref<View>,
    android_ripple?: PressableAndroidRippleConfig,
    disabled?: boolean | null,
    left_icon?: React.ReactNode,
    right_icon?: React.ReactNode,
    children?: React.ReactNode,
    activeOpacity?: number
    theme?: boolean
    style?: ViewStyle
}

