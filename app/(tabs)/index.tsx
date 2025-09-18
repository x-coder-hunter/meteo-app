import Column from "@/components/builders/Column";
import OnPressed from "@/components/builders/OnPressed";
import Picture from "@/components/builders/Picture";
import Row from "@/components/builders/Row";
import Scroll from "@/components/builders/Scroll";
import Spacer from "@/components/builders/Spacer";
import Texte from "@/components/builders/Texte";
import ReportCard, { reports } from "@/components/commons/report-card";
import WindReportCard, { windreports } from "@/components/commons/wind-report-card";
import { useTheme } from "@/utils/theme/useTheme";
import { Utils } from "@/utils/utils";
import { Feather, MaterialIcons } from "@expo/vector-icons";
import MaterialCommunityIcons from "@expo/vector-icons/build/MaterialCommunityIcons";
import { useRoute } from "@react-navigation/native";
import axios from "axios";
import { router } from "expo-router";
import moment from "moment";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Animated } from "react-native";
import * as Animatable from 'react-native-animatable';

// --- CONFIGURATION ---
const USE_FICTIONAL_DATA = true;
const OPENWEATHER_API_KEY = 'VOTRE_CLE_API_OPENWEATHERMAP';
const DEFAULT_LAT = 12.6392;
const DEFAULT_LON = -8.0029;
// --- FIN CONFIGURATION ---


export default function Index() {
  const [tab, setTab] = useState<"prevision" | "qualite-air">("prevision");
  const fadeAnim = new Animated.Value(0);
  const { colors, theme } = useTheme();



  useEffect(() => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();
  }, [tab, fadeAnim]);


  return (
    <Column flex theme position="relative" padding={20} paddingBottom={0}>

      {/* TITLE & TABS */}
      <Column theme paddingBottom={10} gap={20}>
        <Column gap={5}>
          <Animatable.View animation="bounceIn"><Texte fontFamily="Light" fontSize={28} textAlign="center">Kalaban Coura</Texte></Animatable.View>
          <Animatable.View animation="bounceIn"><Texte fontFamily="Light" fontSize={14} textAlign="center">{Utils.formatDate(new Date())}</Texte></Animatable.View>
        </Column>

        {/* TABS (PREVISION, QUALITE AIR) */}
        <Animatable.View animation="slideInRight">
          <Column alignHorizontal="center" alignVertical="center" overflow="hidden" >
            <Row height={45} rounded={12} backgroundColor={colors.overlay} alignHorizontal="center" alignVertical="center">
              <OnPressed onPress={() => setTab("prevision")} backgroundColor={tab === "prevision" ? colors.primary : colors.transparent} paddingHorizontal={20} height={"100%"} alignHorizontal="center" alignVertical="center" rounded={15}><Texte>Prévision</Texte></OnPressed>
              <OnPressed onPress={() => setTab("qualite-air")} backgroundColor={tab === "qualite-air" ? colors.primary : colors.transparent} paddingLeft={10} paddingRight={10} height={"100%"} alignHorizontal="center" alignVertical="center" rounded={15} ><Texte>Qualité de l'air</Texte></OnPressed>
            </Row>
          </Column>
        </Animatable.View>
      </Column>

      {/* MAIN CONTENT SCROLLABLE */}
      <Scroll flexGrow={1} theme >
        <Animated.View style={{ opacity: fadeAnim }}>
          <Spacer />
          {tab === "prevision" && <Prevision />}
          {tab === "qualite-air" && <QualiteAir />}
          <Spacer space={60} />
        </Animated.View>
      </Scroll>

      {<Column height={150} width={100} position="absolute" zIndex={0} right={-100} top={-100} backgroundColor={colors.overlay} shadowColor={colors.primary} style={{ boxShadow: '0px 2px 800px ' + colors.primary, shadowOffset: { width: 500, height: 500 } }} />}
    </Column>
  );
}




function Prevision() {
  const { colors, theme } = useTheme();


  return (
    <Column flex gap={20}>

      <Spacer space={5} />

      {/* GRANDE ICONE */}
      <Animatable.View animation="slideInRight">
        <Column alignHorizontal="center" alignVertical="center" overflow="hidden"   >
          <Picture image={theme === "dark" ? require("../../assets/images/png1.png") : require("../../assets/images/meteolight.png")} height={300} width={300} />
        </Column>
      </Animatable.View>

      {/* TEMPERATURE - VENT - HUMIDITE */}
      <Animatable.View animation="slideInLeft">
        <Column alignHorizontal="center" alignVertical="center" paddingHorizontal={20} >
          <Row flex width={"full"} gap={15} alignHorizontal="space-around">
            <Column alignHorizontal="center">
              <Texte fontFamily="Light" fontSize={15}>Temperature</Texte>
              <Texte fontFamily="SemiBold" fontSize={17}>32°</Texte>
            </Column>
            <Column alignHorizontal="center">
              <Texte fontFamily="Light" fontSize={15}>Vent</Texte>
              <Texte fontFamily="SemiBold" fontSize={17}>10km/h</Texte>
            </Column>
            <Column alignHorizontal="center">
              <Texte fontFamily="Light" fontSize={15}>Humidité</Texte>
              <Texte fontFamily="SemiBold" fontSize={17}>75%</Texte>
            </Column>
          </Row>
        </Column>
      </Animatable.View>
      <Spacer />

      {/* VIEW REPORT */}
      <Column >
        <Row alignHorizontal="space-between" alignVertical="center" gap={15}>
          <Animatable.View animation="bounceIn"><Texte fontFamily="Light" fontSize={22}>Aujourd'hui</Texte></Animatable.View>
          <Animatable.View animation="bounceIn"><OnPressed onPress={() => router.navigate("/screens/all-reports")}><Texte color={colors.primary} fontFamily="SemiBold">Voir tout le rapport</Texte></OnPressed></Animatable.View>
        </Row>
        <Spacer space={25} />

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

    </Column>
  )
}

function QualiteAir() {
  const { colors } = useTheme();
  const [airQualityForecast, setAirQualityForecast] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedHourData, setSelectedHourData] = useState(null);

  const route = useRoute();
  const coord: any = route.params || { lat: DEFAULT_LAT, lon: DEFAULT_LON };




  const getAqiDescription = (aqiValue: any) => {
    switch (aqiValue) {
      case 1: return 'Bonne';
      case 2: return 'Passable';
      case 3: return 'Modérée';
      case 4: return 'Mauvaise';
      case 5: return 'Très mauvaise';
      default: return 'Inconnu';
    }
  };

  const getAqiIcon = (aqiValue: any) => {
    switch (aqiValue) {
      case 1: return <MaterialIcons name="sentiment-very-satisfied" size={40} color={getAqiColor(aqiValue)} />;
      case 2: return <MaterialIcons name="sentiment-satisfied" size={40} color={getAqiColor(aqiValue)} />;
      case 3: return <MaterialIcons name="sentiment-neutral" size={40} color={getAqiColor(aqiValue)} />;
      case 4: return <MaterialIcons name="sentiment-dissatisfied" size={40} color={getAqiColor(aqiValue)} />;
      case 5: return <MaterialIcons name="sentiment-very-dissatisfied" size={40} color={getAqiColor(aqiValue)} />;
      default: return <MaterialIcons name="help-outline" size={40} color={getAqiColor(aqiValue)} />;
    }
  };


  const getAqiColor = (aqiValue: any) => {
    switch (aqiValue) {
      case 1: return '#50C878';
      case 2: return '#FFD700';
      case 3: return '#FFA500';
      case 4: return '#FF4500';
      case 5: return '#8A2BE2';
      default: return '#D3D3D3';
    }
  };



  const getHealthAdvice = (aqiValue: any) => {
    switch (aqiValue) {
      case 1: return 'La qualité de l\'air est excellente. Profitez de vos activités extérieures.';
      case 2: return 'Qualité acceptable. Les personnes sensibles devraient envisager de réduire les efforts prolongés à l\'extérieur.';
      case 3: return 'Les personnes sensibles peuvent ressentir des effets. Limitez les activités intenses à l\'extérieur.';
      case 4: return 'Tout le monde peut commencer à ressentir des effets. Évitez les activités extérieures prolongées.';
      case 5: return 'Conditions dangereuses. Restez à l\'intérieur autant que possible et utilisez un purificateur d\'air.';
      default: return 'Conseils sanitaires non disponibles pour cet indice.';
    }
  };



  const getHealthAdviceIcon = (aqiValue: any, size?: number) => {
    switch (aqiValue) {
      case 1: return <Feather name="thumbs-up" size={size || 20} color="#4E8AF4" />;
      case 2: return <Feather name="alert-circle" size={size || 20} color="#FFD700" />;
      case 3: return <Feather name="alert-triangle" size={size || 20} color="#FFA500" />;
      case 4: return <MaterialIcons name="warning" size={size || 20} color="#FF4500" />;
      case 5: return <MaterialIcons name="dangerous" size={size || 20} color="#8A2BE2" />;
      default: return <Feather name="help-circle" size={size || 20} color="#6B7280" />;
    }
  };

  const getPollutantIcon = (pollutantName: any) => {
    switch (pollutantName) {
      case 'PM2.5': return <MaterialCommunityIcons name="weather-windy" size={20} color="#4B5563" />;
      case 'PM10': return <MaterialCommunityIcons name="weather-cloudy" size={20} color="#4B5563" />;
      case 'Ozone (O₃)': return <MaterialCommunityIcons name="weather-sunny" size={20} color="#4B5563" />;
      case 'Dioxyde d\'azote (NO₂)': return <MaterialCommunityIcons name="factory" size={20} color="#4B5563" />;
      case 'Monoxyde de carbone (CO)': return <MaterialCommunityIcons name="fire" size={20} color="#4B5563" />;
      default: return <MaterialCommunityIcons name="chemical-weapon" size={20} color="#4B5563" />;
    }
  };

  const generateFictionalForecast = () => {
    const forecastList = [];
    const now = moment();

    for (let i = 0; i < 24; i++) {
      const futureTime = now.clone().add(i, 'hours');
      const aqi = Math.floor(Math.random() * 5) + 1;

      forecastList.push({
        main: { aqi: aqi },
        components: {
          pm2_5: parseFloat((Math.random() * 70 + 5).toFixed(2)),
          pm10: parseFloat((Math.random() * 120 + 10).toFixed(2)),
          o3: parseFloat((Math.random() * 180 + 10).toFixed(2)),
          no2: parseFloat((Math.random() * 80 + 5).toFixed(2)),
          co: parseFloat((Math.random() * 800 + 100).toFixed(2)),
          so2: parseFloat((Math.random() * 50 + 1).toFixed(2)),
          nh3: parseFloat((Math.random() * 20 + 1).toFixed(2)),
          no: parseFloat((Math.random() * 30 + 1).toFixed(2)),
        },
        dt: futureTime.unix(),
      });
    }
    return { list: forecastList };
  };

  useEffect(() => {
    const fetchAirQuality = async () => {
      setLoading(true);
      setError(null);

      try {
        let data;
        if (USE_FICTIONAL_DATA) {
          data = generateFictionalForecast();
          await new Promise((resolve) => setTimeout(resolve, 1500));
        } else {
          if (!OPENWEATHER_API_KEY || OPENWEATHER_API_KEY === 'VOTRE_CLE_API_OPENWEATHERMAP') {
            Alert.alert("Erreur API", "Veuillez configurer votre clé API OpenWeatherMap dans le code.");
            setLoading(false);
            return;
          }
          const url = `http://api.openweathermap.org/data/2.5/air_pollution/forecast?lat=${coord?.lat}&lon=${coord?.lon}&appid=${OPENWEATHER_API_KEY}`;
          const response = await axios.get(url);
          data = response.data;
        }
        setAirQualityForecast(data);

        if (data && data.list.length > 0) {
          const now = moment().unix();
          const closestData = data.list.reduce((prev: any, curr: any) => {
            return Math.abs(curr.dt - now) < Math.abs(prev.dt - now) ? curr : prev;
          });
          setSelectedHourData(closestData);
        }
      } catch (err) {
        console.error("Erreur lors de la récupération des données de qualité de l'air:", err);
        setError("Impossible de récupérer les données de qualité de l'air. Veuillez réessayer.");
      } finally {
        setLoading(false);
      }
    };

    fetchAirQuality();
  }, [coord?.lat, coord?.lon]);


  if (loading) {
    return (
      <Column flex alignHorizontal="center" alignVertical="center">
        <ActivityIndicator size="large" color={colors.primary} />
        <Texte fontFamily="Light">Chargement des prévisions...</Texte>
      </Column>
    );
  }



  if (error) {
    return (
      <Column flex alignHorizontal="center" alignVertical="center">
        <MaterialIcons name="error-outline" size={50} color="#FF3B30" />
        <Texte color={"#FF3B30"}>{error}</Texte>
      </Column>
    );
  }


  if (!airQualityForecast || airQualityForecast?.list?.length === 0) {
    return (
      <Column flex alignHorizontal="center" alignVertical="center">
        <MaterialIcons name="location-off" size={65} color="#888" />
        <Texte >Aucune prévision disponible pour cette localisation.</Texte>
      </Column>
    );
  }

  const todayForecasts = airQualityForecast && airQualityForecast?.list?.filter((item: any) =>
    moment.unix(item.dt).isSame(moment(), 'day') || moment.unix(item.dt).isBetween(moment(), moment().add(24, 'hours'))
  );

  const airQuality = selectedHourData || todayForecasts[0];
  const { aqi } = airQuality.main;
  const components = airQuality.components;

  const relevantComponents = {
    'PM2.5': components.pm2_5,
    'PM10': components.pm10,
    'Ozone (O₃)': components.o3,
    'Dioxyde d\'azote (NO₂)': components.no2,
    'Monoxyde de carbone (CO)': components.co,
  };

  return (
    <Column flex gap={20}>

      <Spacer space={5} />

      {/* GRANDE ICONE */}
      <Column alignHorizontal="center" alignVertical="center" overflow="hidden"   >
        <Picture image={require("../../assets/images/wind00.png")} height={220} width={300} />
      </Column>

      {/* TEMPERATURE - VENT - HUMIDITE */}
      <Column alignHorizontal="center" alignVertical="center" paddingHorizontal={20} >

        <Row gap={2}>
          <MaterialCommunityIcons name="speedometer" size={20} color="white" />
          <Texte >Indice de qualité de l'air à {moment.unix(airQuality.dt).format('HH[h]')}</Texte>
        </Row>


        <Row flex width={"full"} alignHorizontal="center" alignVertical="center" gap={15} >
          <Texte fontFamily="Light" fontSize={100}>{aqi}</Texte>

          <Column gap={5} alignHorizontal="center">
            {getAqiIcon(aqi)}
            <Column alignHorizontal="center">
              <Texte color={getAqiColor(aqi)}>{getAqiDescription(aqi)}</Texte>
              <Texte>Niveau {aqi}/5</Texte>
            </Column>
          </Column>
        </Row>
      </Column>
      <Spacer />

      {/* VIEW REPORT */}
      <Column >
        <Row alignHorizontal="space-between" alignVertical="center" gap={15}>
          <Texte fontFamily="Light" fontSize={22}>Prévisions horaires</Texte>
          <OnPressed onPress={() => router.navigate("/screens/all-reports")}><Texte color={colors.primary} fontFamily="SemiBold">Voir tout le rapport</Texte></OnPressed>
        </Row>
        <Spacer space={25} />

        <Scroll flexGrow={1} scroll_direction="row" >
          <Row gap={15}>
            {React.Children.toArray(
              windreports.map((report, index) => (
                <WindReportCard key={index} data={report} />
              ))
            )}
          </Row>
        </Scroll>
      </Column>


      <Column >
        <Row gap={2} alignVertical="center" >
          <MaterialCommunityIcons name="chemical-weapon" size={22} color="#6B7280" />
          <Texte fontFamily="Light" fontSize={22}>Polluants principaux</Texte>
        </Row>
        <Column gap={10} padding={15} rounded={15} backgroundColor={colors.overlay}>
          {Object.entries(relevantComponents).map(([key, value]) => (
            <Row key={key} padding={5} alignHorizontal="space-between" alignVertical="center"  >
              <Row gap={2}>
                {getPollutantIcon(key)}
                <Texte >{key}</Texte>
              </Row>
              <Texte >
                {value !== undefined ? value.toFixed(2) : 'N/A'} µg/m³
              </Texte>
            </Row>
          ))}
        </Column>
      </Column>

      <Column gap={3}>
        <Row gap={4} alignVertical="center" >
          {getHealthAdviceIcon(aqi, 22)}
          <Texte fontFamily="Light" fontSize={22}>Conseils de santé</Texte>
        </Row>
        <Column gap={10} padding={15} rounded={15} backgroundColor={colors.overlay}>
          <Texte fontFamily="Light">{getHealthAdvice(aqi)}</Texte>
        </Column>
      </Column>


      <Row gap={3} alignVertical="center" alignHorizontal="center">
        <MaterialIcons name="update" size={16} color="#9CA3AF" />
        <Texte fontFamily="Light" fontSize={12}>
          Dernière mise à jour: {moment.unix(airQualityForecast.list[0].dt).format('DD/MM HH:mm')}
        </Texte>
      </Row>
    </Column>
  )
}