import Column from '@/components/builders/Column';
import OnPressed from '@/components/builders/OnPressed';
import Row from '@/components/builders/Row';
import Scroll from '@/components/builders/Scroll';
import Spacer from '@/components/builders/Spacer';
import Texte from '@/components/builders/Texte';
import { useTheme } from '@/utils/theme/useTheme';
import { Utils } from '@/utils/utils';
import { AntDesign, FontAwesome, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Slider from '@react-native-community/slider';
import * as Location from 'expo-location';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Switch, TextInput } from 'react-native';

const SettingsScreen = () => {
    // États pour les paramètres
    const { colors, toggleTheme, theme } = useTheme();

    const [settings, setSettings] = useState({
        temperature: { enabled: true, threshold: 35, unit: 'C' },
        humidity: { enabled: true, threshold: 80 },
        rain: { enabled: true, threshold: 30 },
        wind: { enabled: true, threshold: 60 },
        sunshine: { enabled: true, threshold: 8 },
        notifications: {
            push: true,
            sms: false,
            sound: true,
            vibration: true
        },
        location: {
            auto: true,
            manualLocation: ''
        }
    });

    const [userProfile, setUserProfile] = useState({
        name: '',
        email: '',
        phone: '',
        notificationPreferences: 'all'
    });

    // Charger les paramètres sauvegardés
    useEffect(() => {
        const loadSettings = async () => {
            try {
                const savedSettings = await AsyncStorage.getItem('weatherSettings');
                const savedProfile = await AsyncStorage.getItem('userProfile');

                if (savedSettings) setSettings(JSON.parse(savedSettings));
                if (savedProfile) setUserProfile(JSON.parse(savedProfile));

                if (settings.location.auto) {
                    await requestLocationPermission();
                }
            } catch (error) {
                console.error('Erreur de chargement:', error);
            }
        };

        loadSettings();
    }, []);

    // Sauvegarder les paramètres
    const saveSettings = async () => {
        try {
            await AsyncStorage.setItem('weatherSettings', JSON.stringify(settings));
            await AsyncStorage.setItem('userProfile', JSON.stringify(userProfile));
            alert('Paramètres sauvegardés avec succès!');
        } catch (error) {
            console.error('Erreur de sauvegarde:', error);
        }
    };

    // Demander la permission de localisation
    const requestLocationPermission = async () => {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
            alert('Permission de localisation refusée');
            setSettings(prev => ({
                ...prev,
                location: { ...prev.location, auto: false }
            }));
            return;
        }

        let location = await Location.getCurrentPositionAsync({});
        // console.log('Localisation:', location);
    };

    // Gestion des changements
    const handleToggle = (category: any, field: any) => {
        setSettings((prev: any) => ({
            ...prev,
            [category]: { ...prev[category], [field]: !prev[category][field] }
        }));
    };

    const handleThresholdChange = (category: any, value: any) => {
        setSettings((prev: any) => ({
            ...prev,
            [category]: { ...prev[category], threshold: Math.round(value) }
        }));
    };

    const handleLocationToggle = (value: any) => {
        setSettings(prev => ({
            ...prev,
            location: { ...prev.location, auto: value }
        }));

        if (value) requestLocationPermission();
    };

    const handleProfileChange = (field: any, value: any) => {
        setUserProfile(prev => ({
            ...prev,
            [field]: value
        }));
    };

    return (
        <Column flex theme>
            {/* TITLE & TABS */}
            <Spacer space={20} />
            <Column theme paddingBottom={10} gap={20}>
                <Column gap={5}>
                    <Texte fontFamily="Light" fontSize={28} textAlign="center">Parametrage</Texte>
                    <Texte fontFamily="Light" fontSize={14} textAlign="center">{Utils.formatDate(new Date())}</Texte>
                </Column>
            </Column>

            <Scroll flexGrow={1} theme padding={10} gap={20}>
                <OnPressed onPress={() => { router.navigate("/screens/auths/login") }} flex width={"100%"}>
                    <Row width="full" alignVertical="center" padding={20} rounded={15} backgroundColor={colors.overlay} gap={10}>
                        <AntDesign name="sync" size={20} color={colors.placeholder} />
                        <Row><Texte fontFamily="Light" fontSize={18}>Associer un compte</Texte></Row>
                    </Row>
                </OnPressed>
                <Column padding={20} rounded={15} backgroundColor={colors.overlay} gap={10}>
                    <Row gap={10} alignVertical='center' alignHorizontal='space-between'>
                        <Row alignVertical='center' gap={10} >
                            <FontAwesome name="user" size={20} color={colors.placeholder} />
                            <Texte fontFamily="Bold" fontSize={18}>Profil Utilisateur</Texte>
                        </Row>
                        <OnPressed onPress={saveSettings} width={45} height={45} rounded={45} backgroundColor={colors.overlay} alignHorizontal='center' alignVertical='center'><FontAwesome name="save" size={20} color={colors.primary} /></OnPressed>
                    </Row>

                    <Column gap={5}>
                        <Row marginBottom={10}>
                            <TextInput
                                style={{ height: 45, borderWidth: 0.5, borderColor: colors.placeholder, borderRadius: 5, padding: 10, flex: 1, paddingLeft: 10, color: colors.text }}
                                placeholder="Nom complet"
                                placeholderTextColor={colors.placeholder}
                                value={userProfile.name}
                                onChangeText={(text) => handleProfileChange('name', text)}
                            />
                        </Row>

                        <Column marginBottom={10}>
                            <TextInput
                                style={{ height: 45, borderWidth: 0.5, borderColor: colors.placeholder, borderRadius: 5, padding: 10, flex: 1, paddingLeft: 10, color: colors.text }}
                                placeholderTextColor={colors.placeholder}
                                placeholder="Email"
                                keyboardType="email-address"
                                value={userProfile.email}
                                onChangeText={(text) => handleProfileChange('email', text)}
                            />
                        </Column>

                        <Column marginBottom={10}>
                            <TextInput
                                style={{ height: 45, borderWidth: 0.5, borderColor: colors.placeholder, borderRadius: 5, padding: 10, flex: 1, paddingLeft: 10, color: colors.text }}

                                placeholderTextColor={colors.placeholder}
                                placeholder="Téléphone"
                                keyboardType="phone-pad"
                                value={userProfile.phone}
                                onChangeText={(text) => handleProfileChange('phone', text)}
                            />
                        </Column>
                    </Column>

                    <Texte fontSize={16}>Préférences de notification:</Texte>
                    <Column marginTop={8} gap={5}>
                        <OnPressed
                            onPress={() => handleProfileChange('notificationPreferences', 'all')}
                        >
                            <Row gap={4} alignVertical="center">
                                <Column width={20} height={20} rounded={20} borderWidth={0.5} borderColor={colors.placeholder} alignHorizontal="center" alignVertical="center">
                                    {userProfile.notificationPreferences === 'all' && <Column width={12} height={12} rounded={12} backgroundColor={colors.primary} />}
                                </Column>
                                <Texte fontSize={16}>Toutes les alertes</Texte>
                            </Row>
                        </OnPressed>

                        <OnPressed
                            onPress={() => handleProfileChange('notificationPreferences', 'important')}
                        >
                            <Row gap={4} alignVertical="center">
                                <Column width={20} height={20} rounded={20} borderWidth={0.5} borderColor={colors.placeholder} alignHorizontal="center" alignVertical="center">
                                    {userProfile.notificationPreferences === 'important' && <Column width={12} height={12} rounded={12} backgroundColor={colors.primary} />}
                                </Column>
                                <Texte fontSize={16}>Alertes importantes seulement</Texte>
                            </Row>
                        </OnPressed>

                        <OnPressed
                            onPress={() => handleProfileChange('notificationPreferences', 'none')}
                        >
                            <Row gap={4} alignVertical="center">
                                <Column width={20} height={20} rounded={20} borderWidth={0.5} borderColor={colors.placeholder} alignHorizontal="center" alignVertical="center">
                                    {userProfile.notificationPreferences === 'none' && <Column width={12} height={12} rounded={12} backgroundColor={colors.primary} />}
                                </Column>
                                <Texte fontSize={16}>Aucune notification</Texte>
                            </Row>
                        </OnPressed>
                    </Column>
                </Column>


                {/* Section Paramètres Météo */}
                <Column padding={20} rounded={15} backgroundColor={colors.overlay}>
                    <Row gap={10} marginBottom={16} alignVertical='center'>
                        <MaterialCommunityIcons name="weather-partly-cloudy" size={20} color={colors.placeholder} />
                        <Texte fontFamily='SemiBold' fontSize={18}>Paramètres Météo</Texte>
                    </Row>

                    {/* Température */}
                    <Row marginBottom={12} alignHorizontal="space-between" alignVertical="center">
                        <Column flex>
                            <MaterialCommunityIcons name="thermometer" size={24} color="#e74c3c" />
                            <Texte fontSize={16} color={colors.text}>Température</Texte>
                            <Texte fontSize={14} marginTop={4} color={colors.primary}>
                                Alerte au-dessus de: {settings.temperature.threshold}°{settings.temperature.unit}
                            </Texte>
                        </Column>
                        <Switch
                            value={settings.temperature.enabled}
                            onValueChange={() => handleToggle('temperature', 'enabled')}
                        />
                    </Row>
                    <Slider
                        style={{ height: 40, marginBottom: 20, width: "100%" }}
                        minimumValue={20}
                        maximumValue={50}
                        step={1}
                        value={settings.temperature.threshold}
                        onValueChange={(value) => handleThresholdChange('temperature', value)}
                        minimumTrackTintColor="#e74c3c"
                        maximumTrackTintColor="#ecf0f1"
                        thumbTintColor="#e74c3c"
                    />

                    {/* Humidité */}
                    <Row marginBottom={12} alignHorizontal="space-between" alignVertical="center">
                        <Column flex>
                            <MaterialCommunityIcons name="water-percent" size={24} color="#3498db" />
                            <Texte fontSize={16} color={colors.text}>Humidité</Texte>
                            <Texte fontSize={14} marginTop={4} color={colors.primary}>
                                Alerte au-dessus de: {settings.humidity.threshold}%
                            </Texte>
                        </Column>
                        <Switch
                            value={settings.humidity.enabled}
                            onValueChange={() => handleToggle('humidity', 'enabled')}
                        />
                    </Row>
                    <Slider
                        style={{ height: 40, marginBottom: 20, width: "100%" }}
                        minimumValue={50}
                        maximumValue={100}
                        step={1}
                        value={settings.humidity.threshold}
                        onValueChange={(value) => handleThresholdChange('humidity', value)}
                        minimumTrackTintColor="#3498db"
                        maximumTrackTintColor="#ecf0f1"
                        thumbTintColor="#3498db"
                    />

                    {/* Pluie */}
                    <Row marginBottom={12} alignHorizontal="space-between" alignVertical="center">
                        <Column flex>
                            <MaterialCommunityIcons name="weather-rainy" size={24} color="#3498db" />
                            <Texte fontSize={16} color={colors.text}>Pluie</Texte>
                            <Texte fontSize={14} marginTop={4} color={colors.primary}>
                                Alerte au-dessus de: {settings.rain.threshold}mm/h
                            </Texte>
                        </Column>
                        <Switch
                            value={settings.rain.enabled}
                            onValueChange={() => handleToggle('rain', 'enabled')}
                        />
                    </Row>
                    <Slider
                        style={{ height: 40, marginBottom: 20, width: "100%" }}
                        minimumValue={10}
                        maximumValue={100}
                        step={5}
                        value={settings.rain.threshold}
                        onValueChange={(value) => handleThresholdChange('rain', value)}
                        minimumTrackTintColor="#3498db"
                        maximumTrackTintColor="#ecf0f1"
                        thumbTintColor="#3498db"
                    />

                    {/* Vent */}
                    <Row marginBottom={12} alignHorizontal="space-between" alignVertical="center">
                        <Column flex>
                            <MaterialCommunityIcons name="weather-windy" size={24} color="#2ecc71" />
                            <Texte fontSize={16} color={colors.text}>Vent</Texte>
                            <Texte fontSize={14} marginTop={4} color={colors.primary}>
                                Alerte au-dessus de: {settings.wind.threshold}km/h
                            </Texte>
                        </Column>
                        <Switch
                            value={settings.wind.enabled}
                            onValueChange={() => handleToggle('wind', 'enabled')}
                        />
                    </Row>
                    <Slider
                        style={{ height: 40, marginBottom: 20, width: "100%" }}
                        minimumValue={30}
                        maximumValue={120}
                        step={5}
                        value={settings.wind.threshold}
                        onValueChange={(value) => handleThresholdChange('wind', value)}
                        minimumTrackTintColor="#2ecc71"
                        maximumTrackTintColor="#ecf0f1"
                        thumbTintColor="#2ecc71"
                    />

                    {/* Ensoleillement */}
                    <Row marginBottom={12} alignHorizontal="space-between" alignVertical="center">
                        <Column flex>
                            <MaterialCommunityIcons name="weather-sunny" size={24} color="#f39c12" />
                            <Texte fontSize={16} color={colors.text}>Ensoleillement</Texte>
                            <Texte fontSize={14} marginTop={4} color={colors.primary}>
                                Alerte en dessous de: {settings.sunshine.threshold}h/jour
                            </Texte>
                        </Column>
                        <Switch
                            value={settings.sunshine.enabled}
                            onValueChange={() => handleToggle('sunshine', 'enabled')}
                        />
                    </Row>
                    <Slider
                        style={{ height: 40, marginBottom: 20, width: "100%" }}
                        minimumValue={2}
                        maximumValue={12}
                        step={0.5}
                        value={settings.sunshine.threshold}
                        onValueChange={(value) => handleThresholdChange('sunshine', value)}
                        minimumTrackTintColor="#f39c12"
                        maximumTrackTintColor="#ecf0f1"
                        thumbTintColor="#f39c12"
                    />
                </Column>

                {/* Section Localisation */}
                <Column padding={20} rounded={15} backgroundColor={colors.overlay}>
                    <Row gap={10} marginBottom={16} >
                        <MaterialIcons name="location-on" size={20} color={colors.text} />
                        <Texte fontFamily="SemiBold" fontSize={18} color={colors.text}>Paramètres de Localisation</Texte>
                    </Row>

                    <Row marginBottom={12} alignHorizontal="space-between" alignVertical="center">
                        <Column flex>
                            <Texte fontSize={16} color={colors.text}>Localisation automatique (GPS)</Texte>
                            <Texte fontSize={12} color={colors.primary}>
                                {settings.location.auto ?
                                    'Utilisation de votre position actuelle' :
                                    'Position manuelle requise'}
                            </Texte>
                        </Column>
                        <Switch
                            value={settings.location.auto}
                            onValueChange={handleLocationToggle}
                        />
                    </Row>

                    {!settings.location.auto && (
                        <Row marginBottom={16} gap={10} >
                            <TextInput
                                style={{ height: 45, borderWidth: 0.5, borderColor: colors.placeholder, borderRadius: 5, padding: 10, flex: 1, paddingLeft: 10, color: colors.text }}
                                placeholder="Entrez une ville ou un code postal"
                                placeholderTextColor={colors.placeholder}
                                value={settings.location.manualLocation}
                                onChangeText={(text) => setSettings(prev => ({
                                    ...prev,
                                    location: { ...prev.location, manualLocation: text }
                                }))}
                            />
                            <OnPressed height={45} width={45} rounded={10} backgroundColor={colors.primary} alignHorizontal='center' alignVertical='center' >
                                <MaterialIcons name="search" size={20} color={colors.text} />
                            </OnPressed>
                        </Row>
                    )}
                </Column>




                {/* Section Notifications */}
                <Column padding={20} rounded={15} backgroundColor={colors.overlay}>
                    <Row gap={10} marginBottom={16} alignVertical="center">
                        <MaterialIcons name="notifications" size={20} color={colors.text} />
                        <Texte color={colors.text} fontFamily='SemiBold' fontSize={18}>Paramètres de Notification</Texte>
                    </Row>

                    <Row marginBottom={12} alignHorizontal="space-between" alignVertical="center">
                        <Column flex>
                            <Texte fontSize={16} color={colors.text}>Notifications Push</Texte>
                            <Texte fontSize={12} color={colors.primary}>
                                Recevoir des alertes dans l'application
                            </Texte>
                        </Column>
                        <Switch
                            value={settings.notifications.push}
                            onValueChange={() => handleToggle('notifications', 'push')}
                        />
                    </Row>

                    <Row marginBottom={12} alignHorizontal="space-between" alignVertical="center">
                        <Column flex>
                            <Texte fontSize={16} color={colors.text}>Notifications SMS</Texte>
                            <Texte fontSize={12} color={colors.primary}>
                                Recevoir des alertes par SMS (données mobiles requises)
                            </Texte>
                        </Column>
                        <Switch
                            value={settings.notifications.sms}
                            onValueChange={() => handleToggle('notifications', 'sms')}
                        />
                    </Row>

                    <Row marginBottom={12} alignHorizontal="space-between" alignVertical="center">
                        <Column flex>
                            <Texte fontSize={16} color={colors.text}>Alerte sonore</Texte>
                            <Texte fontSize={12} color={colors.primary}>
                                Jouer un son pour les alertes importantes
                            </Texte>
                        </Column>
                        <Switch
                            value={settings.notifications.sound}
                            onValueChange={() => handleToggle('notifications', 'sound')}
                        />
                    </Row>

                    <Row marginBottom={12} alignHorizontal="space-between" alignVertical="center">
                        <Column flex>
                            <Texte fontSize={16} color={colors.text}>Vibration</Texte>
                            <Texte fontSize={12} color={colors.primary}>
                                Vibrer pour les alertes importantes
                            </Texte>
                        </Column>
                        <Switch
                            value={settings.notifications.vibration}
                            onValueChange={() => handleToggle('notifications', 'vibration')}
                        />
                    </Row>
                </Column>


                <Column padding={20} rounded={15} backgroundColor={colors.overlay}>
                    <Row gap={10} marginBottom={16} alignVertical="center">
                        <MaterialIcons name="settings" size={20} color={colors.text} />
                        <Texte color={colors.text} fontFamily='SemiBold' fontSize={18}>Paramètres application</Texte>
                    </Row>

                    <Row marginBottom={12} alignHorizontal="space-between" alignVertical="center">
                        <Column flex>
                            <Texte fontSize={16} color={colors.text}>Thème</Texte>
                            <Texte fontSize={12} color={colors.primary}>Changer au thème {theme !== "dark" ? "sombre" : "clair"}</Texte>
                        </Column>
                        <OnPressed onPress={toggleTheme} padding={10}>
                            <Row gap={10} alignVertical="center">
                                <Texte fontFamily="SemiBold" fontSize={13} color={colors.text}>{theme !== "dark" ? "Sombre" : "Clair"}</Texte>
                                <FontAwesome name="angle-right" size={20} color={colors.text} />
                            </Row>
                        </OnPressed>
                    </Row>


                </Column>

                <Spacer space={60} />
            </Scroll>
        </Column>
    );
};


export default SettingsScreen;