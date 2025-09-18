import Column from '@/components/builders/Column';
import OnPressed from '@/components/builders/OnPressed';
import Picture from '@/components/builders/Picture';
import Row from '@/components/builders/Row';
import Scroll from '@/components/builders/Scroll';
import Selectbox from '@/components/builders/Selectbox';
import Spacer from '@/components/builders/Spacer';
import Texte from '@/components/builders/Texte';
import { useTheme } from '@/utils/theme/useTheme';
import { Utils } from '@/utils/utils';
import { Ionicons } from '@expo/vector-icons';
import * as Speech from 'expo-speech';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Animated } from 'react-native';

export type ScreenProps = { segment: string }
export default function Agros(props: ScreenProps) {
    const { colors } = useTheme();
    const [tab, setTab] = useState<"conseils" | "calendrier">("conseils");
    const fadeAnim = new Animated.Value(0);

    useEffect(() => {

        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
        }).start();
    }, [tab, props]);



    return (
        <Column flex theme position="relative" padding={20} paddingBottom={0}>
            {/* TITLE & TABS */}
            <Column theme paddingBottom={10} gap={20}>
                <Column gap={5}>
                    <Texte fontFamily="Light" fontSize={28} textAlign="center">Assistance Agrométéorologique</Texte>
                    <Texte fontFamily="Light" fontSize={14} textAlign="center">{Utils.formatDate(new Date())}</Texte>
                </Column>

                {/* TABS (PREVISION, QUALITE AIR) */}
                <Column alignHorizontal="center" alignVertical="center" overflow="hidden" >
                    <Row height={45} rounded={12} backgroundColor={colors.overlay} alignHorizontal="center" alignVertical="center">
                        <OnPressed onPress={() => setTab("conseils")} backgroundColor={tab === "conseils" ? colors.primary : colors.transparent} paddingHorizontal={20} height={"100%"} alignHorizontal="center" alignVertical="center" rounded={15}><Texte>Conseils agricoles</Texte></OnPressed>
                        <OnPressed onPress={() => setTab("calendrier")} backgroundColor={tab === "calendrier" ? colors.primary : colors.transparent} paddingLeft={10} paddingRight={10} height={"100%"} alignHorizontal="center" alignVertical="center" rounded={15}><Texte>Calendrier agrométéo</Texte></OnPressed>
                    </Row>
                </Column>
            </Column>


            {/* MAIN CONTENT SCROLLABLE */}
            <Scroll flexGrow={1} theme >
                <Animated.View style={{ opacity: fadeAnim }}>
                    <Spacer space={45} />
                    {tab === "conseils" ? <ConseilAgro /> :
                        tab === "calendrier" ? <CalendrierAgro /> :
                            <ConseilAgro />}
                    <Spacer space={60} />
                </Animated.View>
            </Scroll>

            <Column height={150} width={100} position="absolute" zIndex={0} right={-100} top={-100} backgroundColor={colors.overlay} shadowColor={colors.primary} style={{ boxShadow: '0px 2px 800px ' + colors.primary, shadowOffset: { width: 500, height: 500 } }} />
        </Column>
    )
}


function ConseilAgro() {
    return (
        <Column>
            <Column gap={20}>
                {React.Children.toArray(
                    conseilsAgricoles?.map((conseil, index) => (

                        <ConseilAgroCard key={index} conseil={conseil} />
                    ))
                )}
            </Column>
        </Column>
    )
}

function ConseilAgroCard({ conseil }: { conseil: ConseilAgricole }) {
    const { colors } = useTheme();


    function Speak(text: string) {
        Speech.stop();
        Speech.speak(text, { language: 'fr-FR', onDone: () => console.log('Lecture terminée'), onError: (e) => console.error('Erreur de lecture:', e), });
    }

    return (
        <Column width={"full"} backgroundColor={colors.overlay} padding={15} rounded={30}>
            <Row flex>
                <Column flex gap={10}>
                    <Column gap={5}>
                        <Texte fontFamily="Light" fontSize={16}>{conseil?.titre}</Texte>
                        <Texte fontFamily="Light" fontSize={12}>{conseil?.resume}</Texte>
                    </Column>
                    <Column>
                        <Texte fontFamily="Light" fontSize={10} color={colors.primary}><Texte fontFamily="Light" fontSize={10} color={colors.placeholder}>Mot clés:</Texte> {conseil?.motsCles?.map((mot, index) => (index > conseilsAgricoles?.length - 1 ? mot : mot + "- "))}</Texte>
                        <Texte fontFamily="Light" fontSize={8} fontStyle='italic' color={colors.placeholder}>{conseil?.datePublication?.toLocaleDateString()}</Texte>
                    </Column>
                </Column>
                <Column width={0.5} height={"full"} backgroundColor={colors.placeholder} marginHorizontal={2} />
                <Column width={50} gap={5} alignHorizontal="center">
                    <OnPressed onPress={() => Speak(conseil?.contenuComplet)}><Column width={40} height={40} rounded={40} alignHorizontal="center" alignVertical="center" borderWidth={0.5} borderColor={colors.placeholder}><Ionicons name='play' size={24} color={colors.primary} /></Column></OnPressed>
                    <Column width={40} height={40} rounded={40} alignHorizontal="center" alignVertical="center" borderWidth={0.5} borderColor={colors.placeholder}><Ionicons name='eye' size={24} color={colors.primary} /></Column>
                </Column>

            </Row>
        </Column>
    )
}

function CalendrierAgro() {
    const { colors } = useTheme();
    const [agroEco, setAgroEco] = useState<any>();
    const [agroCulture, setAgroCulture] = useState<any>();
    const [loading, setLoading] = useState(false);
    const [meteoData, setMeteoData] = useState<MeteoLocalisee | null>(null);
    const [conseils, setConseils] = useState<ConseilAgricole[]>([]);


    useEffect(() => {
        async function loadData() {
            if (agroEco?.id && agroCulture?.id) {
                setLoading(true);
                try {
                    const fetchedMeteo = await fetchMeteoData(agroEco?.id);
                    setMeteoData(fetchedMeteo);
                    if (fetchedMeteo) {
                        const fetchedConseils = await fetchConseils(agroEco?.id, agroCulture?.id, fetchedMeteo);
                        setConseils(fetchedConseils);
                    }
                    setLoading(false);
                } catch (error) {
                    console.error("Erreur lors du chargement des données:", error);
                    Alert.alert("Erreur", "Impossible de charger les données. Veuillez réessayer.");
                } finally {
                    setLoading(false);
                }
            }
        }
        loadData()
    }, [agroEco, agroCulture]);

    function fetchMeteoData(zoneId: string): Promise<MeteoLocalisee> {
        // Détermination de la localisation selon la zone
        const localisation = {
            SOUDANIENNE: { nom: "Zone Soudanienne", lat: 12.6392, lon: -7.9975 },
            SAHELIENNE: { nom: "Zone Sahélienne", lat: 14.5, lon: -4.0 }
        };

        const zone = localisation[zoneId as keyof typeof localisation] || {
            nom: "Zone inconnue",
            lat: 0,
            lon: 0
        };

        const previsions7Jours: PrevisionMeteoJour[] = [
            {
                date: new Date("2025-06-12T12:00:00Z").toDateString(),
                temperatureMin: 26,
                temperatureMax: 34,
                precipitationsMm: 15,
                condition: "Pluie modérée",
                iconeUrl: "https://openweathermap.org/img/wn/10d@2x.png"
            },
            {
                date: new Date("2025-06-13T12:00:00Z").toDateString(),
                temperatureMin: 27,
                temperatureMax: 35,
                precipitationsMm: 5,
                condition: "Averses",
                iconeUrl: "https://openweathermap.org/img/wn/09d@2x.png"
            },
            {
                date: new Date("2025-06-14T12:00:00Z").toDateString(),
                temperatureMin: 28,
                temperatureMax: 36,
                precipitationsMm: 0,
                condition: "Ensoleillé",
                iconeUrl: "https://openweathermap.org/img/wn/01d@2x.png"
            },
            {
                date: new Date("2025-06-15T12:00:00Z").toDateString(),
                temperatureMin: 27,
                temperatureMax: 35,
                precipitationsMm: 0,
                condition: "Ensoleillé",
                iconeUrl: "https://openweathermap.org/img/wn/01d@2x.png"
            },
            {
                date: new Date("2025-06-16T12:00:00Z").toDateString(),
                temperatureMin: 26,
                temperatureMax: 34,
                precipitationsMm: 20,
                condition: "Forte pluie",
                iconeUrl: "https://openweathermap.org/img/wn/10d@2x.png"
            },
            {
                date: new Date("2025-06-17T12:00:00Z").toDateString(),
                temperatureMin: 25,
                temperatureMax: 32,
                precipitationsMm: 10,
                condition: "Pluie",
                iconeUrl: "https://openweathermap.org/img/wn/09d@2x.png"
            },
            {
                date: new Date("2025-06-18T12:00:00Z").toDateString(),
                temperatureMin: 24,
                temperatureMax: 30,
                precipitationsMm: 3,
                condition: "Nuageux",
                iconeUrl: "https://openweathermap.org/img/wn/04d@2x.png"
            },
        ];

        const meteo: MeteoLocalisee = {
            zoneId: zoneId,
            localite: zone.nom,
            previsions7Jours,
            historiquePluieMois: 120
        };

        return new Promise(resolve => setTimeout(() => resolve(meteo), 1000));
    }


    async function fetchConseils(zoneId: string, cultureId: string, meteo: MeteoLocalisee): Promise<ConseilAgricole[]> {
        const conseilsSimules: ConseilAgricole[] = [];

        const pluieJour1 = meteo.previsions7Jours[0].precipitationsMm;

        if (zoneId === "SOUDANIENNE" && cultureId === "Mais" && pluieJour1 > 10) {
            conseilsSimules.push({
                id: 1,
                titre: "Préparation du Sol pour le Maïs",
                resume: "Avec les pluies récentes, c'est le moment idéal pour préparer votre sol pour le maïs.",
                contenuComplet: "Assurez un labour profond pour une bonne aération et un meilleur enracinement. Intégrez de la matière organique si possible. Vérifiez le pH du sol.",
                type: 'recommandation',
                datePublication: new Date('2024-04-15')
            });
        } else if (zoneId === "SAHEL_SUD" && cultureId === "Mil" && pluieJour1 === 0) {
            conseilsSimules.push({
                id: 2,
                titre: "Alerte Sécheresse pour le Mil",
                resume: "Attention à l'absence de pluie. Le mil en phase de germination peut souffrir.",
                contenuComplet: "Envisagez une irrigation d'appoint légère. Surveillez les signes de stress hydrique sur les jeunes plants. Privilégiez les semis précoces dès reprise des pluies.",
                type: 'alerte',
                datePublication: new Date('2024-04-15')
            });
        } else if (zoneId === "GUINEENNE" && cultureId === "Riz" && pluieJour1 > 20) {
            conseilsSimules.push({
                id: 4,
                titre: "Semis direct du riz conseillé",
                resume: "Les fortes précipitations permettent de lancer directement le semis du riz en zone guinéenne.",
                contenuComplet: "Préparez rapidement les parcelles, assurez une bonne mise en eau et sélectionnez des variétés tolérantes à l’humidité prolongée.",
                type: 'recommandation',
                datePublication: new Date('2024-04-15')
            });
        } else if (zoneId === "NORD_SAHELIEN" && cultureId === "Gombo" && pluieJour1 < 5) {
            conseilsSimules.push({
                id: 5,
                titre: "Irrigation recommandée pour le gombo",
                resume: "Les faibles précipitations dans la zone Nord Sahélienne nécessitent une irrigation pour le gombo.",
                contenuComplet: "Utilisez un système goutte-à-goutte ou aspersion pour maintenir l'humidité nécessaire à la levée et à la croissance initiale.",
                type: 'recommandation',
                datePublication: new Date('2024-04-15')
            });
        } else {
            conseilsSimules.push({
                id: 3,
                titre: "Conseil Général de Surveillance",
                resume: "Continuez de surveiller vos cultures et les conditions climatiques.",
                contenuComplet: "Maintenez une observation régulière de vos plants pour détecter tout signe de maladie ou d'attaque parasitaire. Ajustez vos pratiques en fonction des évolutions météo.",
                type: 'general',
                datePublication: new Date('2024-04-15')
            });
        }

        return new Promise(resolve => setTimeout(() => resolve(conseilsSimules), 1500));
    }



    function Speak(text: string) {
        Speech.stop();
        Speech.speak(text, { language: 'fr-FR', onDone: () => console.log('Lecture terminée'), onError: (e) => console.error('Erreur de lecture:', e), });
    }


    return (
        <Column>
            <Column gap={2}>
                <Texte fontFamily="Light" >Zone agro-ecologique</Texte>
                <Selectbox
                    data={zonesAgroEcologiques ? zonesAgroEcologiques.map(zone => ({ label: zone.nom, value: zone.id, ...zone })) : []}
                    onSelect={setAgroEco}
                    placeholder='Choisisez une zone'
                    borderColor={colors.placeholder}
                    borderWidth={0.5}

                    colors={{ itemText: colors.text, selectedItemBackground: colors.transparent, searchPlaceholder: colors.placeholder, searchText: colors.text, checkIcon: colors.primary, modalOverlay: "rgba(255,255,255,0.5)" }}

                />
            </Column>

            <Column gap={2}>
                <Texte fontFamily="Light" >Culture</Texte>
                <Selectbox
                    data={cultures ? cultures.map(zone => ({ label: zone.nom, value: zone.id, ...zone })) : []}
                    onSelect={setAgroCulture}
                    placeholder='Choisisez une culture'
                    borderColor={colors.placeholder}
                    borderWidth={0.5}
                    textStyle={{ color: colors.text }}
                    colors={{ itemText: colors.text, selectedItemBackground: colors.transparent, searchPlaceholder: colors.placeholder, searchText: colors.text, checkIcon: colors.primary, modalOverlay: "rgba(255,255,255,0.5)" }}
                />
            </Column>
            {loading && <ActivityIndicator size="large" color={colors.primary} />}

            {/* SHOW LOCATION METEO */}
            {meteoData &&
                <Column gap={10}>
                    <Spacer space={20} />
                    <Texte fontFamily="Light" fontSize={22} marginLeft={10} textAlign='center'>Météo actuelle - {meteoData?.localite}</Texte>

                    <Scroll scroll_direction="row">
                        <Row gap={10}>
                            {React.Children.toArray(
                                meteoData?.previsions7Jours?.map((prevision, index) => (
                                    <MeteoCard key={index} data={prevision} />
                                ))
                            )}
                        </Row>
                    </Scroll>
                    <Texte marginLeft={10} fontFamily='Light' fontSize={14} textAlign="center">Pluie cumulée ce mois: {meteoData?.historiquePluieMois} mm</Texte>
                </Column>
            }

            {/* SHOW CONSEILS */}
            {(conseils && conseils?.length > 0) &&
                <Column gap={10}>
                    <Spacer space={20} />
                    <Texte fontFamily="Light" fontSize={22} marginLeft={10} textAlign='center'>Conseils</Texte>
                    <Row gap={10}>
                        {React.Children.toArray(
                            conseils?.map((conseil, index) => (
                                <ConseilCard key={index} data={conseil} speak={Speak} />
                            ))
                        )}
                    </Row>
                </Column>
            }


            <Texte></Texte>
        </Column>
    )
}




const zonesAgroEcologiques: ZoneAgroEcologique[] = [
    {
        id: "SAHEL_SUD",
        nom: "Zone Sahélienne Sud (Mali)",
        description: "Caractérisée par des précipitations faibles à modérées et des températures élevées.",
        caracteristiquesClimatiques: {
            pluviometrieMoyenneAnnuelle: "300-600 mm",
            temperaturesMoyennes: "28-35°C"
        },
        typesSolDominants: ["Sols sableux", "Sols argilo-sableux"],
        culturesPrincipales: ["Mil", "Sorgho", "Niébé", "Arachide"],
        // ... ajouter geojson pour la carte
    },
    {
        id: "SOUDANIENNE",
        nom: "Zone Soudanienne (Mali)",
        description: "Région plus humide avec une saison des pluies plus longue.",
        caracteristiquesClimatiques: {
            pluviometrieMoyenneAnnuelle: "600-1200 mm",
            temperaturesMoyennes: "25-30°C"
        },
        typesSolDominants: ["Sols argileux", "Sols limoneux"],
        culturesPrincipales: ["Maïs", "Coton", "Riz", "Manioc"],
        // ...
    },
    {
        id: "GUINEENNE",
        nom: "Zone Guinéenne (Mali)",
        description: "Zone la plus humide du pays avec une végétation dense.",
        caracteristiquesClimatiques: {
            pluviometrieMoyenneAnnuelle: "1200-1800 mm",
            temperaturesMoyennes: "24-28°C"
        },
        typesSolDominants: ["Sols ferrallitiques", "Sols hydromorphes"],
        culturesPrincipales: ["Riz", "Banane", "Café", "Igname"],
        // ...
    },
    {
        id: "NORD_SAHELIEN",
        nom: "Zone Nord Sahélienne (Mali)",
        description: "Zone aride avec une végétation clairsemée, très exposée à la désertification.",
        caracteristiquesClimatiques: {
            pluviometrieMoyenneAnnuelle: "100-300 mm",
            temperaturesMoyennes: "30-40°C"
        },
        typesSolDominants: ["Sols sableux", "Sols rocailleux"],
        culturesPrincipales: ["Pastèque", "Oignon", "Gombo (sous irrigation)", "Fourrages"],
        // ...
    }
];

// Tableau d'objets ConseilAgricole
const conseilsAgricoles: ConseilAgricole[] = [
    {
        id: 1,
        titre: "Optimisation de l'Irrigation du Maïs",
        categorie: "Gestion de l'Eau, Culture du Maïs",
        resume: "Découvrez les techniques d'irrigation efficaces pour maximiser le rendement du maïs tout en économisant l'eau.",
        contenuComplet: "L'irrigation goutte à goutte et l'aspersion à faible pression sont recommandées pour le maïs. Surveillez l'humidité du sol avec des capteurs pour adapter précisément l'apport en eau aux stades de croissance de la plante.",
        imageUrl: "https://example.com/images/mais_irrigation.jpg",
        audioUrl: "https://example.com/audio/mais_irrigation.mp3",
        datePublication: new Date('2024-05-10'),
        motsCles: ["maïs", "irrigation", "eau", "rendement"],
        type: 'general'
    },
    {
        id: 2,
        titre: "Prévention des Maladies de la Pomme de Terre",
        categorie: "Protection des Cultures, Pomme de Terre",
        resume: "Conseils pour identifier et prévenir les maladies courantes qui affectent les cultures de pommes de terre.",
        contenuComplet: "La rotation des cultures est essentielle pour briser le cycle des maladies. Utilisez des variétés résistantes et assurez une bonne aération entre les plants.",
        imageUrl: "https://example.com/images/pomme_de_terre_maladies.jpg",
        audioUrl: "https://example.com/audio/pomme_de_terre_maladies.mp3",
        datePublication: new Date('2024-06-01'),
        motsCles: ["pomme de terre", "maladies", "prévention", "phytosanitaire"],
        type: 'alerte'
    },
    {
        id: 3,
        titre: "Compostage en Milieu Rural",
        categorie: "Fertilisation, Sols",
        resume: "Guide pratique pour créer et utiliser un compost de qualité pour enrichir vos sols agricoles.",
        contenuComplet: "Le compostage transforme les déchets organiques en un amendement riche pour le sol. Alternez les matières vertes et brunes. Aérez régulièrement.",
        imageUrl: "https://example.com/images/compostage_rural.jpg",
        datePublication: new Date('2024-04-15'),
        motsCles: ["compost", "sol", "fertilisant", "biologique"],
        type: 'recommandation'
    },
    {
        id: 4,
        titre: "Techniques de Semis Direct sous Couvert Végétal",
        categorie: "Méthodes Agroécologiques",
        resume: "Réduisez l’érosion et améliorez la fertilité du sol grâce au semis direct sous couvert.",
        contenuComplet: "Le semis direct sous couvert végétal permet de préserver l'humidité du sol, réduire les besoins en herbicides, et augmenter la biodiversité microbienne. Utilisez des légumineuses comme couvert pour fixer l’azote.",
        imageUrl: "https://example.com/images/semis_direct.jpg",
        audioUrl: "https://example.com/audio/semis_direct.mp3",
        datePublication: new Date('2024-03-25'),
        motsCles: ["semis", "sol", "agroécologie", "couvert végétal"],
        type: 'recommandation'
    },
    {
        id: 5,
        titre: "Gestion Intégrée des Ravageurs du Mil",
        categorie: "Protection des Cultures, Mil",
        resume: "Stratégies pour limiter l'impact des ravageurs sans nuire à l'environnement.",
        contenuComplet: "Surveillez régulièrement vos champs pour détecter les infestations précoces. Favorisez les auxiliaires naturels comme les coccinelles. En cas d’infestation importante, utilisez des biopesticides à base de neem ou de Bacillus thuringiensis.",
        imageUrl: "https://example.com/images/ravageurs_mil.jpg",
        audioUrl: "https://example.com/audio/ravageurs_mil.mp3",
        datePublication: new Date('2024-05-20'),
        motsCles: ["mil", "ravageurs", "protection", "écologique"],
        type: 'alerte'
    },
    {
        id: 6,
        titre: "Calendrier de Fertilisation pour le Sorgho",
        categorie: "Fertilisation, Sorgho",
        resume: "Optimisez les apports en nutriments au bon moment pour un meilleur rendement.",
        contenuComplet: "Effectuez un apport de fumier bien décomposé à la préparation du sol. Ajoutez de l'urée à la levée et au tallage. Évitez le surdosage d’azote pendant la floraison pour prévenir la verse.",
        imageUrl: "https://example.com/images/fertilisation_sorgho.jpg",
        audioUrl: "https://example.com/audio/fertilisation_sorgho.mp3",
        datePublication: new Date('2024-06-10'),
        motsCles: ["sorgho", "fertilisation", "azote", "rendement"],
        type: 'general'
    }
];


const cultures: Culture[] = [
    {
        id: "MIL",
        nom: "Mil",
        description: "Céréale résiliente, adaptée aux zones arides et semi-arides.",
        besoinsClimatiquesGeneraux: {
            temperatureOptimale: "28-32°C",
            pluviometrieCycle: "400-600 mm"
        },
        stadesDeCroissance: [
            { nom: "Semis", dureeJours: 7, besoinsEau: "Faibles" },
            { nom: "Levée", dureeJours: 10, besoinsEau: "Modérés" },
            { nom: "Tallage", dureeJours: 20, besoinsEau: "Modérés" },
            { nom: "Floraison", dureeJours: 15, besoinsEau: "Élevés", sensibiliteMaladies: ["Mildiou"] },
            { nom: "Fructification", dureeJours: 30, besoinsEau: "Modérés" },
            { nom: "Maturité", dureeJours: 15, besoinsEau: "Faibles" }
        ],
        periodeSemisTypique: "Juin-Juillet",
        periodeRecolteTypique: "Septembre-Octobre"
    },
    {
        id: "Mais",
        nom: "Maïs",
        description: "Céréale nécessitant plus d'eau que le mil, à fort potentiel de rendement.",
        besoinsClimatiquesGeneraux: {
            temperatureOptimale: "25-30°C",
            pluviometrieCycle: "600-800 mm"
        },
        stadesDeCroissance: [
            { nom: "Semis", dureeJours: 7, besoinsEau: "Faibles" },
            { nom: "Levée", dureeJours: 10, besoinsEau: "Modérés" },
            { nom: "8 Feuilles", dureeJours: 20, besoinsEau: "Modérés" },
            { nom: "Floraison/Fructification", dureeJours: 30, besoinsEau: "Très Élevés", sensibiliteMaladies: ["Fusariose"] },
            { nom: "Remplissage des grains", dureeJours: 25, besoinsEau: "Élevés" },
            { nom: "Maturité", dureeJours: 15, besoinsEau: "Faibles" }
        ],
        periodeSemisTypique: "Mai-Juin",
        periodeRecolteTypique: "Août-Septembre"
    },
    {
        id: "SOR",
        nom: "Sorgho",
        description: "Céréale tolérante à la sécheresse, cultivée dans les régions chaudes.",
        besoinsClimatiquesGeneraux: {
            temperatureOptimale: "27-35°C",
            pluviometrieCycle: "400-700 mm"
        },
        stadesDeCroissance: [
            { nom: "Semis", dureeJours: 6, besoinsEau: "Faibles" },
            { nom: "Levée", dureeJours: 8, besoinsEau: "Modérés" },
            { nom: "Tallage", dureeJours: 18, besoinsEau: "Modérés" },
            { nom: "Montaison", dureeJours: 20, besoinsEau: "Élevés" },
            { nom: "Floraison", dureeJours: 10, besoinsEau: "Élevés", sensibiliteMaladies: ["Charbon du sorgho"] },
            { nom: "Remplissage des grains", dureeJours: 25, besoinsEau: "Modérés" },
            { nom: "Maturité", dureeJours: 15, besoinsEau: "Faibles" }
        ],
        periodeSemisTypique: "Juin",
        periodeRecolteTypique: "Septembre-Octobre"
    },
    {
        id: "RIZ",
        nom: "Riz",
        description: "Céréale cultivée principalement en zone humide ou inondée.",
        besoinsClimatiquesGeneraux: {
            temperatureOptimale: "24-30°C",
            pluviometrieCycle: "1000-1500 mm"
        },
        stadesDeCroissance: [
            { nom: "Pépinière", dureeJours: 15, besoinsEau: "Élevés" },
            { nom: "Transplantation", dureeJours: 5, besoinsEau: "Très Élevés" },
            { nom: "Tallage", dureeJours: 20, besoinsEau: "Élevés" },
            { nom: "Épiaison", dureeJours: 15, besoinsEau: "Très Élevés" },
            { nom: "Floraison", dureeJours: 10, besoinsEau: "Très Élevés", sensibiliteMaladies: ["Pyriculariose", "Bactériose"] },
            { nom: "Remplissage des grains", dureeJours: 20, besoinsEau: "Modérés" },
            { nom: "Maturité", dureeJours: 15, besoinsEau: "Faibles" }
        ],
        periodeSemisTypique: "Juin-Juillet",
        periodeRecolteTypique: "Octobre-Novembre"
    }
];



interface ConseilAgricole {
    id: number;
    titre: string;
    categorie?: string;
    resume: string;
    contenuComplet: string;
    imageUrl?: string; // Propriété optionnelle pour l'URL de l'image
    audioUrl?: string; // Propriété optionnelle pour l'URL du fichier audio
    datePublication: Date;
    motsCles?: string[]; // Propriété optionnelle pour les mots-clés
    type: 'general' | 'alerte' | 'recommandation';
}


interface PrevisionMeteoJour {
    date: string; // YYYY-MM-DD
    temperatureMin: number;
    temperatureMax: number;
    precipitationsMm: number;
    condition: string;
    iconeUrl: string; // URL vers une icône météo
}

interface MeteoLocalisee {
    zoneId: string;
    localite: string; // Nom de la ville ou village
    previsions7Jours: PrevisionMeteoJour[];
    historiquePluieMois: number;
}

interface Culture {
    id: string; // Ex: "MIL"
    nom: string; // Ex: "Mil"
    description: string;
    besoinsClimatiquesGeneraux: {
        temperatureOptimale: string; // Ex: "28-32°C"
        pluviometrieCycle: string; // Ex: "400-600 mm"
    };
    stadesDeCroissance: {
        nom: string; // Ex: "Semis"
        dureeJours: number; // Ex: 7
        besoinsEau: string; // Ex: "Faibles"
        sensibiliteMaladies?: string[]; // Ex: ["Fonte des semis"]
    }[];
    periodeSemisTypique: string; // Ex: "Juin-Juillet"
    periodeRecolteTypique: string; // Ex: "Septembre-Octobre"
}

interface ZoneAgroEcologique {
    id: string; // Ex: "SAHEL_SUD"
    nom: string; // Ex: "Zone Sahélienne Sud"
    description: string;
    caracteristiquesClimatiques: {
        pluviometrieMoyenneAnnuelle: string; // Ex: "300-600 mm"
        temperaturesMoyennes: string; // Ex: "28-35°C"
    };
    typesSolDominants: string[]; // Ex: ["Sols sableux", "Sols argilo-sableux"]
    culturesPrincipales: string[]; // Ex: ["Mil", "Sorgho", "Niébé"]
    // Coordonnées géographiques ou limites pour la cartographie
    geojson?: any; // Pour stocker les données GeoJSON de la zone
}




function MeteoCard({ data }: { data: PrevisionMeteoJour }) {
    const { colors } = useTheme();
    return (
        <Column alignHorizontal='center' alignVertical="center" padding={15} width={"20%"} rounded={30} backgroundColor={colors.overlay}>
            <Column gap={2} alignHorizontal="center" alignVertical='center'>
                <Texte fontFamily="Light" fontSize={18}>{new Date(data?.date).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' })}</Texte>
                <Picture image={{ uri: data?.iconeUrl }} width={40} height={40} />
            </Column>
            <Column gap={2} alignHorizontal="center">
                <Texte>{data?.condition}</Texte>
                <Texte>{data?.temperatureMin}°C - {data?.temperatureMax}°C</Texte>
                <Texte>{data?.precipitationsMm} mm</Texte>
            </Column>
        </Column>
    )
}



function ConseilCard({ data, speak }: { data: ConseilAgricole, speak: (text: string) => void }) {
    const { colors } = useTheme();

    return (
        <Column width={"full"} backgroundColor={"rgba(255,255,255,0.2)"} padding={15} rounded={15} style={{ borderLeftWidth: 4, borderLeftColor: "#28A745" }}>
            <Column flex >
                <Texte fontFamily="Bold" fontSize={18} color={"#28A745"}>{data?.titre}</Texte>
                <Texte fontFamily='Light' color={colors.text}>{data?.resume}</Texte>
            </Column>
            <Column gap={10}>
                <Column alignHorizontal="center">
                    <OnPressed onPress={() => speak(data?.contenuComplet)} width={50} height={50} rounded={50} borderWidth={1} borderColor={colors.primary} alignHorizontal="center" alignVertical="center" backgroundColor={colors.overlay}><Ionicons name="play" size={24} color={colors.primary} /></OnPressed>
                </Column>
                <OnPressed onPress={() => Alert.alert(data?.titre, data?.contenuComplet)} backgroundColor={"#6c757d"} height={45} rounded={15} alignHorizontal="center" alignVertical="center"><Texte>Voir les détails</Texte></OnPressed>
            </Column>
        </Column>
    )
}