import Column from '@/components/builders/Column'
import OnPressed from '@/components/builders/OnPressed'
import Row from '@/components/builders/Row'
import Scroll from '@/components/builders/Scroll'
import Spacer from '@/components/builders/Spacer'
import Texte from '@/components/builders/Texte'
import FullWidthReportCard, { fullwidthreports } from '@/components/commons/full-width-report-card'
import ReportCard, { reports } from '@/components/commons/report-card'
import { useTheme } from '@/utils/theme/useTheme'
import { FontAwesome } from '@expo/vector-icons'
import { router } from 'expo-router'
import React from 'react'

export default function AllReports() {
    const { colors } = useTheme();

    return (
        <Column flex theme padding={20} paddingBottom={0} position='relative'>
            {/* TITLE & DATE */}
            <Row alignHorizontal="space-between" alignVertical="center" gap={15} paddingBottom={10}>
                <Column alignHorizontal="flex-start" alignVertical="center" >
                    <OnPressed width={40} height={40} rounded={40} backgroundColor={colors.overlay} alignHorizontal="center" alignVertical="center" onPress={() => router.back()}>
                        <FontAwesome name="angle-left" size={24} color={colors.text} />
                    </OnPressed>
                </Column>
                <Column flex alignHorizontal="center" alignVertical="center">
                    <Texte fontFamily="Light" fontSize={28} textAlign="center">Rapport prévision</Texte>
                </Column>
                <Column alignHorizontal="center" alignVertical="center" >
                    <OnPressed opacity={0} zIndex={-1} width={40} height={40} rounded={40} backgroundColor={colors.overlay} alignHorizontal="center" alignVertical="center" onPress={() => router.back()}>
                        <FontAwesome name="angle-left" size={24} color={colors.text} />
                    </OnPressed>
                </Column>
            </Row>

            {/* MAIN CONTENT SCROLLABLE */}
            <Scroll flexGrow={1} theme >
                <Spacer space={60} />

                <Column flex gap={20}>




                    {/* SMALL REPORT CARD */}
                    <Column >
                        <Row alignHorizontal="space-between" alignVertical="center" gap={15}>
                            <Texte fontFamily="Light" fontSize={22}>Aujourd'hui</Texte>
                            <Texte fontFamily="Light" fontSize={18}>12 Juin, 2025</Texte>
                        </Row>
                        <Spacer space={15} />

                        <Scroll flexGrow={1} scroll_direction="row" >
                            <Row gap={15}>
                                {React.Children.toArray(
                                    reports.map((report, index) => (
                                        <ReportCard key={index} data={report} />
                                    ))
                                )}
                            </Row>
                        </Scroll>
                    </Column>
                    <Spacer space={15} />

                    {/* FULL WIDTH REPORT CARD */}
                    <Column >
                        <Row alignHorizontal="space-between" alignVertical="center" gap={15}>
                            <Texte fontFamily="Light" fontSize={22}>Prochaine prévision</Texte>
                            <FontAwesome name='calendar' size={20} color={colors.text} />
                        </Row>
                        <Spacer space={15} />

                        <Column gap={15}>
                            {React.Children.toArray(
                                fullwidthreports.map((report, index) => (
                                    <FullWidthReportCard key={index} data={report} />
                                ))
                            )}
                        </Column>
                    </Column>

                </Column>
                <Spacer space={60} />
            </Scroll>
            <Column height={150} width={100} position="absolute" zIndex={0} right={-100} top={-100} backgroundColor={colors.overlay} shadowColor={colors.primary} style={{ boxShadow: '0px 2px 800px ' + colors.primary, shadowOffset: { width: 500, height: 500 } }} />
        </Column>
    )
}