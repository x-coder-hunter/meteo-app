import Column from '@/components/builders/Column'
import OnPressed from '@/components/builders/OnPressed'
import Row from '@/components/builders/Row'
import Scroll from '@/components/builders/Scroll'
import Spacer from '@/components/builders/Spacer'
import Texte from '@/components/builders/Texte'
import { useTheme } from '@/utils/theme/useTheme'
import { Utils } from '@/utils/utils'
import { Ionicons, MaterialIcons } from '@expo/vector-icons'
import React, { useEffect, useState } from 'react'
import { Animated } from 'react-native'




export default function Report() {
    const fadeAnim = new Animated.Value(0);
    const [location, setLocation] = useState(null);
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);


    const alertDatas: AlertDatasType[] = [
        {
            id: '1',
            type: 'heavyRain',
            value: 45,
            threshold: 30,
            date: new Date().toISOString(),
            area: location ? 'Votre position' : 'Région par défaut',
            duration: '2h',
            severity: 'Modérée'
        },
        {
            id: '2',
            type: 'extremeHeat',
            value: 38,
            threshold: 35,
            date: new Date(Date.now() - 3600000).toISOString(),
            area: 'Toute la région',
            duration: 'Jusqu\'à 18h',
            severity: 'Élevée'
        },
        {
            id: '3',
            type: 'strongWinds',
            value: 45,
            threshold: 30,
            date: new Date().toISOString(),
            area: location ? 'Votre position' : 'Région par défaut',
            duration: '2h',
            severity: 'Modérée'
        },
        {
            id: '4',
            type: 'thunderstorm',
            value: 45,
            threshold: 30,
            date: new Date().toISOString(),
            area: location ? 'Votre position' : 'Région par défaut',
            duration: '2h',
            severity: 'Modérée'
        },
        {
            id: '5',
            type: 'heavyRain',
            value: 45,
            threshold: 30,
            date: new Date().toISOString(),
            area: location ? 'Votre position' : 'Région par défaut',
            duration: '2h',
            severity: 'Modérée'
        },
        {
            id: '6',
            type: 'extremeHeat',
            value: 38,
            threshold: 35,
            date: new Date(Date.now() - 3600000).toISOString(),
            area: 'Toute la région',
            duration: 'Jusqu\'à 18h',
            severity: 'Élevée'
        }
    ];

    useEffect(() => {
        Animated.sequence([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
            }),
        ]).start();

        // fetchAlerts()
    }, [alertDatas]);






    // const fetchAlerts = async () => {
    //     try {
    //         // Simulation avec données mockées + localisation si disponible


    //         setAlerts(mockAlerts?.sort((a: any, b: any) => new Date(b?.date as any) - new Date(a.date as any)));
    //     } catch (error) {
    //         console.error("Erreur:", error);
    //     } finally {
    //         setLoading(false);
    //         setRefreshing(false);
    //     }
    // };



    return (
        <Column flex theme position="relative" padding={20} paddingBottom={0}>
            {/* TITLE & TABS */}
            <Column theme paddingBottom={10} gap={20}>
                <Column gap={5}>
                    <Texte fontFamily="Light" fontSize={28} textAlign="center">Alertes Météorologiques</Texte>
                    <Texte fontFamily="Light" fontSize={14} textAlign="center">{Utils.formatDate(new Date())}</Texte>
                </Column>


            </Column>
            {/* MAIN CONTENT SCROLLABLE */}
            <Scroll flexGrow={1} theme >
                {/* <WeatherChart
                    data={rainfallData}
                    type="heavyRain"
                    threshold={30}
                    style={{ marginHorizontal: 16 }}
                /> */}
                <Animated.View style={{ opacity: 1 }}>
                    <Spacer space={45} />
                    <Column gap={10}>
                        {React.Children.toArray(
                            alertDatas.map((alert: any, index: number) => <ReportCard key={index} alert={alert} />)
                        )}
                    </Column>
                    <Spacer space={60} />
                </Animated.View>
            </Scroll>
        </Column>
    )
}

const rainfallData = [
    { hour: '0h', value: 12 },
    { hour: '2h', value: 18 },
    { hour: '4h', value: 25 },
    { hour: '6h', value: 32 },
    { hour: '8h', value: 28 },
    { hour: '10h', value: 22 },
];

function ReportCard({ alert }: { alert: any }) {
    const { colors } = useTheme();
    const [showDetails, setShowDetails] = useState(false);
    const anim = new Animated.Value(0);

    useEffect(() => {
        Animated.timing(anim, {
            toValue: showDetails ? 1 : 0,
            duration: 300,
            useNativeDriver: true
        }).start();
    }, [showDetails]);


    return (
        <OnPressed onPress={() => setShowDetails(!showDetails)} padding={15} rounded={15} backgroundColor={colors.overlay} overflow="hidden" width={"100%"} >
            <Column gap={10} width={"100%"}>
                <Row alignHorizontal="space-between">
                    <Texte fontFamily="Bold" fontSize={18}>{alertTypes[alert?.type]?.name}</Texte>
                    <Column padding={2} paddingHorizontal={10} rounded={5} backgroundColor={alertTypes[alert?.type]?.color}><Texte>{alert?.severity}</Texte></Column>
                </Row>
                <Row gap={5} alignVertical="center">
                    <Ionicons name="location-sharp" size={14} color={colors.placeholder} />
                    <Texte>{alert?.area}</Texte>
                </Row>
                <Row alignHorizontal="space-between" alignVertical="center">
                    <Texte color={alertTypes[alert?.type]?.color}>Valeur: {alert?.value}</Texte>
                    <Texte>Seuil: {alert?.threshold}</Texte>
                </Row>

                <Animated.View style={{ opacity: anim, height: showDetails ? "auto" : 0, overflow: "hidden", width: "100%" }}>
                    <Column gap={5} >
                        <Column marginBottom={5} height={0.5} width={"full"} backgroundColor={colors.placeholder} />
                        <Texte>{alertTypes[alert?.type]?.description}</Texte>
                        <Row gap={5} alignVertical="center">
                            <Ionicons name="time-sharp" size={14} color={colors.placeholder} />
                            <Texte>Durée: {alert?.duration}</Texte>
                        </Row>
                        <Row gap={5} alignVertical="center">
                            <MaterialIcons name="radar" size={14} color={colors.placeholder} />
                            <Texte>Détecté le {new Date(alert?.date).toLocaleString()}</Texte>
                        </Row>

                    </Column>
                </Animated.View>

            </Column>
        </OnPressed>
    )
}

type AlertDatasType = {
    id: string;
    type: string;
    value: number;
    threshold: number;
    date: string;
    area: string;
    duration: string;
    severity: string;
};





const alertTypes: any = {
    heavyRain: {
        name: 'Pluie forte',
        color: '#3498db',
        icon: 'weather-rainy',
        description: 'Risque d\'inondations et de circulation difficile'
    },
    extremeHeat: {
        name: 'Chaleur extrême',
        color: '#e74c3c',
        icon: 'weather-sunny',
        description: 'Risque de déshydratation et coup de chaleur'
    },
    strongWinds: {
        name: 'Vents violents',
        color: '#2ecc71',
        icon: 'weather-windy',
        description: 'Risque de chutes d\'arbres et de dommages matériels'
    },
    thunderstorm: {
        name: 'Orages',
        color: '#9b59b6',
        icon: 'weather-lightning',
        description: 'Risque de foudre et de vents destructeurs'
    }
};