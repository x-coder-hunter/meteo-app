import { AnimatableNumericValue, ColorValue, DimensionValue, Image, ImageErrorEventData, ImageLoadEventData, ImageProgressEventDataIOS, ImageResizeMode, ImageSourcePropType, ImageStyle, ImageURISource, LayoutChangeEvent, MatrixTransform, MaximumOneOf, NativeSyntheticEvent, PerspectiveTransform, RotateTransform, RotateXTransform, RotateYTransform, RotateZTransform, ScaleTransform, ScaleXTransform, ScaleYTransform, SkewXTransform, SkewYTransform, TranslateXTransform, TranslateYTransform } from 'react-native'
import React from 'react'

function Picture(props: PICTURE_TYPE) {
    const customStyle: ImageStyle = {

        width: props?.width === "full" ? "100%" : props?.responsive ? "100%" : (props?.size || props?.width),
        maxWidth: props?.maxWidth === "full" ? "100%" : (props?.size || props?.maxWidth),
        minWidth: props?.minWidth === "full" ? "100%" : (props?.size || props?.minWidth),
        height: props?.height === "full" ? "100%" : props?.responsive ? undefined : (props?.size || props?.height),
        maxHeight: props?.maxHeight === "full" ? "100%" : (props?.size || props?.maxHeight),
        minHeight: props?.minHeight === "full" ? "100%" : (props?.size || props?.minHeight),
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
        borderWidth: props?.borderWidth,
        borderColor: props?.borderColor,
        borderRadius: props?.rounded,
        opacity: props?.opacity,
        zIndex: props?.zIndex,
        shadowColor: props?.shadowColor,
        shadowOffset: props?.shadowOffset,
        shadowOpacity: props?.shadowOpacity,
        shadowRadius: props?.shadowRadius,
        transform: props?.transform,
        backfaceVisibility: props?.backfaceVisibility,
        tintColor: props?.tintColor,
        aspectRatio: props?.responsive ? 1 : undefined,
        resizeMode: props?.responsive ? "contain" : props?.resizeMode,
        ...props?.style
    }

    return (
        <Image
            source={props?.image}
            fadeDuration={props?.fadeDuration}
            onLayout={props?.onLayout}
            onLoad={props?.onLoad}
            onLoadEnd={props?.onLoadEnd}
            onLoadStart={props?.onLoadStart}
            onProgress={props?.onProgress}
            onPartialLoad={props?.onPartialLoad}
            onMagicTap={props?.onMagicTap}
            onError={props?.onError}
            ref={props?.reference}
            loadingIndicatorSource={props?.loadingIndicatorSource}
            tintColor={props?.tintColor}
            style={customStyle}
        />
    )
}
export default React.memo(Picture)

type PICTURE_TYPE = {
    resizeMode?: ImageResizeMode,
    responsive?: boolean,
    tintColor?: ColorValue,
    loadingIndicatorSource?: ImageURISource
    reference?: React.Ref<Image>,
    onLayout?: ((event: LayoutChangeEvent) => void),
    onLoad?: ((event: NativeSyntheticEvent<ImageLoadEventData>) => void)
    onLoadEnd?: (() => void)
    onLoadStart?: (() => void)
    onPartialLoad?: (() => void)
    onProgress?: ((event: NativeSyntheticEvent<ImageProgressEventDataIOS>) => void)
    onMagicTap?: (() => void)
    onError?: ((error: NativeSyntheticEvent<ImageErrorEventData>) => void)
    fadeDuration?: number
    image?: ImageSourcePropType,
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
    borderWidth?: number,
    borderColor?: ColorValue,
    rounded?: string | AnimatableNumericValue,
    opacity?: AnimatableNumericValue,
    zIndex?: number,
    overflow?: "visible" | "hidden",
    position?: "absolute" | "relative" | "static",
    top?: DimensionValue,
    bottom?: DimensionValue,
    left?: DimensionValue,
    right?: DimensionValue,
    shadowColor?: ColorValue,
    shadowOffset?: { width: number; height: number; }
    shadowOpacity?: AnimatableNumericValue,
    shadowRadius?: number,
    transform?: Readonly<MaximumOneOf<PerspectiveTransform & RotateTransform & RotateXTransform & RotateYTransform & RotateZTransform & ScaleTransform & ScaleXTransform & ScaleYTransform & TranslateXTransform & TranslateYTransform & SkewXTransform & SkewYTransform & MatrixTransform>[]> | string,
    backfaceVisibility?: "visible" | "hidden",
    style?: ImageStyle
}