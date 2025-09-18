import Column from '@/components/builders/Column';
import OnPressed from '@/components/builders/OnPressed';
import Row from '@/components/builders/Row';
import Scroll from '@/components/builders/Scroll';
import Spacer from '@/components/builders/Spacer';
import Texte from '@/components/builders/Texte';
import LocationPickCard, { picklocationitems } from '@/components/commons/location-pick-card';
import { useTheme } from '@/utils/theme/useTheme';
import { FontAwesome } from '@expo/vector-icons';
import React from 'react';
import { TextInput } from 'react-native';

export default function Search() {
    const { colors } = useTheme();

    return (
        <Column flex theme position="relative" padding={20} paddingBottom={0}>
            {/* TITLE */}
            <Column gap={20}>
                <Column gap={5}>
                    <Texte fontFamily="Light" fontSize={28} textAlign="center">Choisir un emplacement</Texte>
                    <Texte fontFamily="Light" fontSize={14} textAlign="center">Trouvez votre région ou ville pour laquelle vous souhaitez connaître les informations météorologiques détaillées à ce moment-là.</Texte>
                </Column>
                <Row alignHorizontal="space-between" alignVertical="center" gap={10} >
                    <Row flex backgroundColor={colors.overlay} height={55} alignHorizontal="space-between" alignVertical="center" rounded={15} paddingLeft={15} paddingRight={10}>
                        <FontAwesome name="search" size={24} color={colors.placeholder} />
                        <TextInput placeholder='Rechercher' placeholderTextColor={colors.placeholder} style={{ flex: 1, color: colors.text }} />
                    </Row>
                    <OnPressed width={55} height={55} rounded={15} backgroundColor={colors.overlay} alignHorizontal="center" alignVertical="center" >
                        <FontAwesome name="map-marker" size={24} color={colors.placeholder} />
                    </OnPressed>
                </Row>
            </Column>

            {/* MAIN CONTENT SCROLLABLE */}
            <Scroll flexGrow={1} theme>
                <Spacer space={40} />
                <Row gap={20} flexWrap="wrap" alignHorizontal="space-between" style={{ rowGap: 0 }}>
                    {React.Children.toArray(
                        picklocationitems?.map((item, index) => (
                            <Column key={index} width={"46.5%"} marginTop={(index % 2 !== 0 && index > 0) ? 20 : 0}>
                                <LocationPickCard data={item} />
                            </Column>
                        ))
                    )}
                </Row>
                <Spacer space={60} />
            </Scroll>
            <Column height={150} width={100} position="absolute" zIndex={0} right={-100} top={-100} backgroundColor={colors.overlay} shadowColor={colors.primary} style={{ boxShadow: '0px 2px 800px ' + colors.primary, shadowOffset: { width: 500, height: 500 } }} />
        </Column>
    )
}