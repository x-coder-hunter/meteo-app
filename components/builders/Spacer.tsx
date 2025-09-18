import React from 'react'
import { DimensionValue, View, ViewStyle } from 'react-native'

function Spacer(props: SPACER_TYPE) {

    const customStyle: ViewStyle = {
        height: !props?.horizontal ? props?.space || 10 : undefined,
        width: props?.horizontal ? props?.space || 10 : undefined
    }

    return (
        <View style={customStyle}></View>
    )
}

export default React.memo(Spacer)

type SPACER_TYPE = {
    space?: DimensionValue,
    horizontal?: boolean
}